import { readFileSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import type { QuartzEmitterPlugin } from "../plugins/types"
import type { FilePath } from "../util/path"
const read = (name: string) => readFileSync(path.join("quartz/ampliado", name), "utf8")
const norm = (s: string) =>
  s
    .normalize("NFC")
    .toLowerCase()
    .trim()
    .replace(/\/index$/, "")
export const ExpandedGraph: QuartzEmitterPlugin = () => ({
  name: "ArkeoExpandedGraph",
  externalResources: (ctx) => ({
    js: [
      {
        loadTime: "afterDOMReady",
        contentType: "inline",
        spaPreserve: true,
        script: read("home.js").replace(
          "__HOME_VERSION__",
          encodeURIComponent(process.env.GITHUB_SHA || ctx.buildId),
        ),
      },
      {
        loadTime: "afterDOMReady",
        contentType: "inline",
        spaPreserve: true,
        // Version the iframe, but keep its pathname stable for saved pins and favorites.
        script: read("open.js").replace(
          "__GRAPH_BUILD__",
          encodeURIComponent(process.env.GITHUB_SHA || ctx.buildId),
        ),
      },
    ],
  }),
  async emit(ctx, content) {
    const pages = content
      .map(([, file]) => file.data)
      .filter(
        (d) =>
          d.slug &&
          d.frontmatter?.publish === true &&
          !d.frontmatter.unlisted &&
          !d.frontmatter.private &&
          !d.frontmatter.draft &&
          !d.frontmatter.password &&
          !d.frontmatter.encrypted,
      )
    const ids = new Map<string, number>(),
      aliases = new Map<string, number>()
    const nodes = pages.map((d, i) => {
      const p = d.frontmatter!,
        slug = String(d.slug),
        f = String(d.relativePath ?? slug),
        name = String(p.title || path.basename(f, ".md"))
      ids.set(norm(slug), i)
      for (const key of [name, path.basename(f, ".md"), ...[p.aliases].flat()]) {
        if (typeof key !== "string") continue
        const k = norm(key)
        aliases.set(k, aliases.has(k) && aliases.get(k) !== i ? -1 : i)
      }
      const c = /relig|teolog|cultos|templo ecum|dioses|deidades|templus mag|iglesia/i.test(
        f + " " + p.group_type,
      )
        ? 5
        : /Economía del Albedrío|Las Travesías del Albedrío/i.test(name)
          ? 6
          : p.location_type || /GEOGRÁFICO|LOCALIZACIONES/i.test(f) || p.topic === "geobiologia"
            ? 0
            : p.group_type || /ORGANIZACIONES|FAMILIAS Y NOBLES/i.test(f)
              ? 3
              : p.character_type || /PERSONAJES/i.test(f)
                ? 1
                : /MAGIA|CONOCIMIENTOS/i.test(f) || p.topic === "magia"
                  ? 2
                  : /CALENDARIOS|HISTORIA/i.test(f) || p.topic === "historia"
                    ? 4
                    : 6
      // Mirror the Handouts and Homebrew views in ARKEOFICTA ENTRADAS.base.
      const handout = Object.hasOwn(p, "handout_type")
      const homebrew =
        p.handout_type === "ficha-de-barco" ||
        [p.tags].flat().some((tag) => /^#?homebrew$/i.test(String(tag)))
      return [
        name,
        handout ? 7 : homebrew ? 8 : c,
        /^#[a-f0-9]{6}$/i.test(String(p.graph_color)) ? p.graph_color : null,
        slug,
        Math.max(0, Math.min(5, Number(p.graph_importance) || 0)),
        handout && homebrew,
      ]
    })
    const pairs = new Map<string, number[]>()
    pages.forEach((d, i) => {
      function connect(j: number | undefined, r: number) {
        if (j == null || j < 0 || j === i) return
        const a = Math.min(i, j),
          b = Math.max(i, j),
          k = a + ":" + b
        if (!r || !pairs.has(k)) pairs.set(k, [a, b, r])
      }
      for (const link of d.links ?? []) connect(ids.get(norm(link)), 0)
      for (const [k, v] of Object.entries(d.frontmatter!)) {
        if (k.startsWith("related_") || k === "parent_location")
          for (const [, target] of JSON.stringify(v ?? "").matchAll(/\[\[([^\]|#]+)/g))
            connect(aliases.get(norm(path.basename(target))), 1)
      }
    })
    const edges = [...pairs.values()]
    const positions = layout(
      nodes.map((n) => Number(n[1])),
      edges,
    )
    const output = path.join(ctx.argv.output, "static", "arkeoficta-graph.html")
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(
      output,
      read("view.html").replace("/*GRAPH_DATA*/", () =>
        JSON.stringify({ nodes, edges, positions }).replaceAll("<", "\\u003c"),
      ),
    )
    const home = path.join(ctx.argv.output, "static", "arkeo-inicio.json")
    const entries = (type: number) =>
      nodes
        .filter((n) => n[1] === type || n[5])
        .map((n) => [n[0], n[3]])
        .sort((a, b) => String(a[0]).localeCompare(String(b[0]), "es"))
    await writeFile(home, JSON.stringify({ Handouts: entries(7), Homebrew: entries(8) }))
    return [output as FilePath, home as FilePath]
  },
})
function layout(categories: number[], edges: number[][]) {
  let p = categories.map((c, i) => {
    let a = c * 0.9,
      r = 60 + (100 * (i % 9)) / 9
    return {
      x: 210 * Math.cos(a) + r * Math.sin(i * 2.4),
      y: 180 * Math.sin(a) + r * Math.cos(i * 2.4),
      u: 0,
      v: 0,
      d: 0,
    }
  })
  for (let [i, j] of edges) {
    p[i].d++
    p[j].d++
  }
  for (let t = 0; t < Math.min(400, Math.max(10, Math.floor(28000000 / (p.length * p.length)))); t++) {
    function push(a: (typeof p)[number], b: (typeof p)[number], f: (d: number) => number) {
      let x = a.x - b.x,
        y = a.y - b.y,
        d = Math.hypot(x, y) || 1,
        k = f(d) / d
      a.u += x * k
      a.v += y * k
      b.u -= x * k
      b.v -= y * k
    }
    p.forEach((a, i) => {
      a.u -= a.x * 0.004
      a.v -= a.y * 0.004
      for (let j = 0; j < i; j++) push(a, p[j], (d) => 70 / (d * d + 30) + Math.max(0, 35 - d) * 0.2)
    })
    for (let [i, j] of edges) push(p[i], p[j], (d) => ((62 - d) * 0.07) / Math.sqrt(Math.max(p[i].d, p[j].d)))
    for (let a of p) {
      a.x += a.u * 0.75
      a.y += a.v * 0.75
      a.u *= 0.64
      a.v *= 0.64
    }
  }
  let positions = p.map((a) => [Math.round(a.x), Math.round(a.y)])
  return positions
}
