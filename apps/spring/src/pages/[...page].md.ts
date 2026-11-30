import type { APIRoute, GetStaticPaths } from "astro"
import { buildPageMarkdown } from "@carpet/seo"
import { site } from "../site.config"

// A Markdown copy of each page at <path>.md. The site Worker serves it in place
// of the HTML when a client asks for Accept: text/markdown.
const pages = buildPageMarkdown(site)

export const getStaticPaths: GetStaticPaths = () => Object.keys(pages).map((page) => ({ params: { page } }))

export const GET: APIRoute = ({ params }) =>
  new Response(pages[params.page as string], { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
