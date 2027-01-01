#!/usr/bin/env node
/**
 * Lighthouse gate for every site: each page listed in apps/<site>/lighthouserc.json
 * must meet that file's assertions (100 in every category, no layout shift).
 *
 * It runs the same Lighthouse, static server and assertion code as `lhci autorun`
 * (all three come from @lhci/cli), but runs pages in parallel, one Chrome per page,
 * instead of one Node process and one Chrome per run, one page at a time.
 *
 * Usage (after `bun run build`):
 *   node scripts/lighthouse.mjs                 every site
 *   node scripts/lighthouse.mjs conroe willis   only these sites
 *   node scripts/lighthouse.mjs --shard 2/6     the second of six site groups (CI)
 *   node scripts/lighthouse.mjs --list          print "site page" for every run, run nothing
 * Options: --jobs N (pages at once, default: half the logical CPUs), --manifest FILE (write the pages run).
 * Every report is saved under .lighthouseci/runs/<site>/.
 * Exits 1 with one line per failed assertion and a local repro command.
 */
import { availableParallelism, tmpdir } from "node:os"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { fork } from "node:child_process"
import { createRequire } from "node:module"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
// Loaded on first use, so `--list` works before `bun install`.
let lhci
async function loadLhci() {
  if (lhci) return lhci
  const lhciRequire = createRequire(createRequire(import.meta.url).resolve("@lhci/cli/package.json"))
  const lighthousePath = lhciRequire.resolve("lighthouse")
  lhci = {
    FallbackServer: lhciRequire("./src/collect/fallback-server.js"),
    getAllAssertionResults: lhciRequire("@lhci/utils/src/assertions.js").getAllAssertionResults,
    lighthouse: (await import(lighthousePath)).default,
    chromeLauncher: await import(createRequire(lighthousePath).resolve("chrome-launcher")),
  }
  return lhci
}

// Lighthouse keeps global state (timing marks), so runs can't share a process.
// Each parallel slot is a long-lived child process that runs one page at a time.
if (process.argv[2] === "--worker") {
  process.on("message", async ({ url, settings, out }) => {
    try {
      writeFileSync(out, JSON.stringify(await runOne(url, settings)))
      process.send({ ok: true })
    } catch (error) {
      process.send({ ok: false, error: String(error?.stack ?? error) })
    }
  })
}

const args = process.argv.slice(2)
const option = (name) => {
  const i = args.indexOf(name)
  if (i === -1) return undefined
  const value = args[i + 1]
  if (value === undefined || value.startsWith("--")) throw new Error(`${name} needs a value`)
  args.splice(i, 2)
  return value
}
const shard = option("--shard")
// Total Blocking Time is measured CPU time: more pages at once than real cores
// slows every page and fails good sites. Half the logical CPUs is safe on
// machines with 2 threads per core; raise it only where cores aren't shared.
const jobs = Number(option("--jobs") ?? Math.max(1, Math.floor(availableParallelism() / 2)))
const manifestPath = option("--manifest")
const listOnly = args.includes("--list")
const named = args.filter((a) => !a.startsWith("--"))

/** Every site with a Lighthouse config, sorted so shards are stable. */
/**
 * Every site, sorted so shards are stable. A site is any app with an Astro
 * config; each must have a lighthouserc.json, and no other lhci config file
 * (lhci would read those, this runner would not).
 */
export function allSites() {
  const apps = readdirSync(join(root, "apps")).sort()
  for (const app of apps) {
    const files = readdirSync(join(root, "apps", app))
    const other = files.filter((f) => /^\.?lighthouserc\./.test(f) && f !== "lighthouserc.json")
    if (other.length) throw new Error(`apps/${app}: rename ${other.join(", ")} to lighthouserc.json; this runner reads only that file`)
    if (files.includes("astro.config.mjs") && !files.includes("lighthouserc.json")) {
      throw new Error(`apps/${app}: every site needs a lighthouserc.json (copy one from another site)`)
    }
  }
  return apps.filter((app) => existsSync(join(root, "apps", app, "lighthouserc.json")))
}

// Only options this runner applies exactly as lhci does. Anything else is
// refused, so a config can never ask for a check that silently doesn't run.
const COLLECT_KEYS = new Set(["staticDistDir", "url", "numberOfRuns", "settings"])
const SETTINGS_KEYS = new Set(["disableFullPageScreenshot", "chromeFlags"])
const ASSERT_KEYS = new Set(["aggregationMethod", "assertions", "preset"])

function pickSites() {
  const sites = allSites()
  for (const site of named) if (!sites.includes(site)) throw new Error(`No apps/${site}/lighthouserc.json`)
  const chosen = named.length ? sites.filter((s) => named.includes(s)) : sites
  if (!shard) return chosen
  const [index, count] = shard.split("/").map(Number)
  if (!(count >= 1 && index >= 1 && index <= count)) throw new Error(`--shard must be i/n with 1 <= i <= n, got ${shard}`)
  return chosen.filter((_, i) => i % count === index - 1)
}

function readConfig(site) {
  const file = `apps/${site}/lighthouserc.json`
  const { ci } = JSON.parse(readFileSync(join(root, file), "utf8"))
  // lhci's default is 3 runs; keep it.
  const { staticDistDir, url: paths, numberOfRuns = 3, settings = {} } = ci.collect
  const refuse = (where, keys, known) => {
    const unknown = Object.keys(keys).filter((k) => !known.has(k))
    if (unknown.length) throw new Error(`${file}: ${where} ${unknown.join(", ")} not supported by scripts/lighthouse.mjs (supported: ${[...known].join(", ")})`)
  }
  refuse("ci has", ci, new Set(["collect", "assert"]))
  refuse("ci.collect has", ci.collect, COLLECT_KEYS)
  refuse("ci.collect.settings has", settings, SETTINGS_KEYS)
  refuse("ci.assert has", ci.assert ?? {}, ASSERT_KEYS)
  if (!Array.isArray(paths) || paths.length === 0) throw new Error(`${file}: ci.collect.url must list at least one page`)
  if (!Number.isInteger(numberOfRuns) || numberOfRuns < 1) throw new Error(`${file}: ci.collect.numberOfRuns must be 1 or more`)
  if (!ci.assert?.assertions && !ci.assert?.preset) throw new Error(`${file}: ci.assert needs assertions`)
  return { dist: join(root, "apps", site, staticDistDir), paths, numberOfRuns, settings, assert: ci.assert }
}

async function runOne(url, settings) {
  const { chromeLauncher, lighthouse } = await loadLhci()
  const flags = ["--headless=new", ...(settings.chromeFlags ?? "").split(/\s+/).filter(Boolean)]
  if (process.env.LIGHTHOUSE_NO_SANDBOX) flags.push("--no-sandbox")
  const chrome = await chromeLauncher.launch({ chromeFlags: flags })
  try {
    const { chromeFlags: _, ...rest } = settings
    const result = await lighthouse(url, { port: chrome.port, output: "json", logLevel: "error", ...rest })
    if (!result) throw new Error(`Lighthouse returned nothing for ${url}`)
    return result.lhr
  } finally {
    await chrome.kill()
  }
}

/** Runs every task on `size` worker processes; each task gets a function that runs one page. */
async function pool(tasks, size) {
  const results = new Array(tasks.length)
  let next = 0
  const slot = async () => {
    const child = fork(new URL(import.meta.url).pathname, ["--worker"], { stdio: "inherit" })
    const run = (url, settings, out) =>
      new Promise((resolve, reject) => {
        const onExit = (code) => reject(new Error(`Lighthouse worker exited with ${code} while running ${url}`))
        child.once("exit", onExit)
        child.once("message", (m) => {
          child.off("exit", onExit)
          m.ok ? resolve(JSON.parse(readFileSync(out, "utf8"))) : reject(new Error(m.error))
        })
        child.send({ url, settings, out })
      })
    try {
      if (warmUp) await run(warmUp.url, {}, join(warmUp.dir, `run-${child.pid}.json`))
      while (next < tasks.length) {
        const i = next++
        results[i] = await tasks[i](run)
      }
    } finally {
      child.kill()
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, tasks.length) }, slot))
  return results
}

if (process.argv[2] === "--worker") await new Promise(() => {})
const sites = pickSites()
const plan = sites.flatMap((site) => {
  const config = readConfig(site)
  return config.paths.flatMap((path) => Array.from({ length: config.numberOfRuns }, (_, run) => ({ site, path, run })))
})

if (!plan.length) throw new Error(`No pages to run (shard ${shard ?? "none"}, sites ${named.join(" ") || "all"})`)
if (listOnly) {
  for (const { site, path } of plan) console.log(`${site} ${path}`)
  process.exit(0)
}

const { FallbackServer, getAllAssertionResults } = await loadLhci()
const started = Date.now()
const servers = new Map()
let warmUp
const lhrsBySite = new Map()
try {
  for (const site of sites) {
    const { dist } = readConfig(site)
    if (!existsSync(join(dist, "index.html"))) throw new Error(`apps/${site}: no built site in ${dist}; run the build first`)
    const server = new FallbackServer(dist, false)
    await server.listen()
    servers.set(site, server)
    lhrsBySite.set(site, [])
  }

  // A fresh machine's first Lighthouse run is slow (cold Chrome and disk caches):
  // on CI its median blocking time was 206ms against 0ms for later runs, which
  // failed good pages. Each worker first loads a blank page, and that run is
  // never scored, so every scored run measures the site, not the cold start.
  const warmUpDir = mkdtempSync(join(tmpdir(), "lighthouse-warm-up-"))
  writeFileSync(join(warmUpDir, "index.html"), '<!doctype html><html lang="en"><title>Warm-up</title><p>Warm-up</p></html>')
  const warmUpServer = new FallbackServer(warmUpDir, false)
  await warmUpServer.listen()
  servers.set(" warm-up", warmUpServer)
  warmUp = { dir: warmUpDir, url: `http://127.0.0.1:${warmUpServer.port}/index.html` }

  const tasks = plan.map(({ site, path, run: n }) => async (run) => {
    const saved = join(root, ".lighthouseci", "runs", site)
    mkdirSync(saved, { recursive: true })
    const out = join(saved, `${path.replace(/\W+/g, "_")}-${n + 1}.json`)
    const lhr = await run(`http://127.0.0.1:${servers.get(site).port}${path}`, readConfig(site).settings, out)
    lhrsBySite.get(site).push(lhr)
    return { site, path, lhr }
  })
  const runs = await pool(tasks, jobs)

  const failures = []
  for (const { site, path, lhr } of runs) {
    if (lhr.runtimeError) failures.push(`apps/${site} ${path}: Lighthouse could not load the page: ${lhr.runtimeError.code} ${lhr.runtimeError.message}`)
  }
  for (const site of sites) {
    const { assert } = readConfig(site)
    for (const r of getAllAssertionResults(assert, lhrsBySite.get(site))) {
      if (r.level !== "error") continue
      const page = r.url ? new URL(r.url).pathname : "(all pages)"
      failures.push(`apps/${site}/lighthouserc.json ${page}: ${r.auditProperty ? `${r.auditId}.${r.auditProperty}` : r.auditId} expected ${r.operator} ${r.expected}, got ${r.actual}`)
    }
  }

  const seconds = ((Date.now() - started) / 1000).toFixed(1)
  if (manifestPath) writeFileSync(manifestPath, runs.map(({ site, path }) => `${site} ${path}\n`).sort().join(""))
  console.log(`Lighthouse: ${runs.length} run(s) of ${new Set(runs.map((r) => r.site + r.path)).size} page(s) on ${sites.length} site(s) in ${seconds}s, ${jobs} at a time`)
  if (failures.length) {
    for (const line of failures) console.log(`FAIL ${line}`)
    const failedSites = [...new Set(failures.map((l) => l.split(/[/ ]/)[1]))]
    console.log(`Repro: bun run build --filter=${failedSites.map((s) => `@carpet/${s}`).join(" --filter=")} && node scripts/lighthouse.mjs ${failedSites.join(" ")}`)
    process.exitCode = 1
  }
} finally {
  for (const server of servers.values()) await server.close()
}
