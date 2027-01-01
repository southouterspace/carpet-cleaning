#!/usr/bin/env bun
/**
 * `bun check -b` checks only the projects the root tsconfig.json references.
 * Fail when a tsconfig under apps/ or packages/ is missing from that list, so
 * a new app can't go unchecked.
 */
import { readFileSync } from "node:fs"

const root = JSON.parse(readFileSync(new URL("../tsconfig.json", import.meta.url), "utf8"))
const referenced = new Set(root.references.map((r) => r.path.replace(/^\.\//, "")))
const found = [...new Bun.Glob("{apps,packages}/*/tsconfig*.json").scanSync({ cwd: new URL("..", import.meta.url).pathname })]
const missing = found.filter((p) => !referenced.has(p)).sort()
if (missing.length) {
  for (const p of missing) console.log(`FAIL ${p} is not in the root tsconfig.json references, so it is never type checked. Add { "path": "./${p}" }.`)
  process.exit(1)
}
