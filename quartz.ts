import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { Owlbear } from "./quartz/plugins/emitters/owlbear"
import { PageTypeDispatcher } from "./quartz/plugins/pageTypes/dispatcher"
import type { QuartzComponent } from "./quartz/components/types"
import { resolveRelative } from "./quartz/util/path"
import { h } from "preact"

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[-_\s]+/g, " ").trim()
const values = (v: unknown): string[] => Array.isArray(v) ? v.flatMap(values) : typeof v === "string" ? [v] : []
const target = (s: string) => s.replace(/^!?\[\[/, "").replace(/\]\]$/, "").split("|")[0].split("#")[0].replace(/\.md$/i, "").trim()

const RelatedArticles: QuartzComponent = ({ fileData, allFiles }) => {
  const slug = fileData.slug
  if (!slug || slug === "index" || !fileData.frontmatter) return null
  const fm = fileData.frontmatter as Record<string, unknown>
  const candidates = allFiles.filter(f => {
    const m = f.frontmatter as Record<string, unknown> | undefined
    return f.slug && f.slug !== slug && f.slug !== "index" && m && !m.unlisted && !m.password && !m.draft && m.publish !== false
  })
  const chosen = new Map<string, typeof candidates[number]>()
  const keys = ["related_characters", "related_groups", "related_locations", "related_events", "related_articles", "related"]
  for (const key of keys) {
    for (const raw of values(fm[key])) {
      const name = normalize(target(raw))
      if (!name) continue
      const matches = candidates.filter(f => {
        const m = f.frontmatter as Record<string, unknown>
        const path = String(f.slug)
        return [path, path.split("/").pop() ?? "", ...values(m.title), ...values(m.aliases)].some(s => normalize(s) === name)
      })
      if (matches.length === 1) chosen.set(String(matches[0].slug), matches[0])
    }
  }
  for (const raw of values(fileData.links)) {
    if (chosen.size >= 6) break
    const match = candidates.find(f => f.slug === raw)
    if (match) chosen.set(raw, match)
  }
  const entries = [...chosen.values()].slice(0, 6)
  if (!entries.length) return null
  return h("section", { class: "arkeoficta-related", "aria-label": "Artículos relacionados" },
    h("h2", null, "Artículos relacionados"),
    h("div", { class: "arkeoficta-related-grid" }, entries.map(f => {
      const m = f.frontmatter as Record<string, unknown>
      const title = String(m.title ?? f.slug!.split("/").pop())
      const summary = values(m.resumen)[0] ?? values(m.description)[0]
      return h("a", { class: "internal arkeoficta-related-card", href: resolveRelative(slug, f.slug!) },
        h("strong", null, title), summary ? h("span", null, summary) : null)
    })))
}
RelatedArticles.css = `
.arkeoficta-related { clear: both; margin: 3rem 0 1.5rem; border-top: 1px solid var(--gray); padding-top: 1rem; }
.arkeoficta-related h2 { margin: 0 0 1rem; color: var(--dark); }
.arkeoficta-related-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 220px),1fr)); gap: .75rem; }
.arkeoficta-related-grid a.arkeoficta-related-card { display: flex; flex-direction: column; gap: .35rem; padding: .85rem; border: 1px solid color-mix(in srgb,var(--secondary) 30%,transparent); border-radius: 6px; background: color-mix(in srgb,var(--secondary) 6%,var(--light)); line-height: 1.4; overflow-wrap: anywhere; }
.arkeoficta-related-card span { font-size: .85rem; font-weight: 400; color: var(--darkgray); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.arkeoficta-related-grid a:hover { border-color: var(--secondary); }
.toc .toc-content li a { display: block; padding: .2rem .4rem; border-inline-start: 2px solid transparent; line-height: 1.35; font-size: .88rem; opacity: 1; color: var(--darkgray); }
.toc .toc-content li a.arkeoficta-current { color: var(--secondary); border-inline-start-color: var(--secondary); background: color-mix(in srgb,var(--secondary) 10%,transparent); font-weight: 700; border-radius: 0 4px 4px 0; }
@media (min-width:1201px) { .page > #quartz-body .sidebar.right .toc { flex: 1 1 auto; min-height: 0; } .toc .toc-content:not(.collapsed) { overflow-y: auto; } }
`
RelatedArticles.afterDOMLoaded = `
(() => {
  let frame = 0;
  function update() {
    frame = 0;
    const links = Array.from(document.querySelectorAll('.toc a[data-for]'));
    const pairs = links.map(a => [a, document.getElementById(a.getAttribute('data-for'))]).filter(p => p[1] && !p[1].closest('.callout[data-callout="infobox"], .callout[data-callout^="infobox-"]'));
    let current = pairs[0]?.[0];
    for (const [a, heading] of pairs) {
      if (heading.getBoundingClientRect().top <= 130) current = a;
    }
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = pairs.at(-1)?.[0];
    for (const a of links) {
      a.classList.toggle('arkeoficta-current', a === current);
      if (a === current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  document.addEventListener('nav', schedule);
  document.addEventListener('render', schedule);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  schedule();
})();
`

const config = await loadQuartzConfig()
config.plugins.emitters.push(Owlbear())
export const layout = await loadQuartzLayout()
const content = layout.byPageType.content ?? {}
layout.byPageType.content = { ...content, afterBody: [...(content.afterBody ?? layout.defaults.afterBody ?? []), RelatedArticles] }
const dispatcher = config.plugins.emitters.findIndex(e => e.name === "PageTypeDispatcher")
if (dispatcher >= 0) config.plugins.emitters[dispatcher] = PageTypeDispatcher(layout)
export default config
