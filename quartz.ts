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


const Timeline: QuartzComponent = ({ fileData, allFiles }) => {
  if (!fileData.slug || !/(?:^|\/)Timeline-del-Albedr[ií]o$/i.test(decodeURI(String(fileData.slug)))) return null
  const folder = String(fileData.slug).split("/").slice(0,-1).join("/")
  const sources = allFiles.filter(f => {
    const m = f.frontmatter as Record<string, unknown> | undefined
    return f.slug && f.slug !== fileData.slug && String(f.slug).split("/").slice(0,-1).join("/") === folder && m && !m.unlisted && !m.password && !m.draft && m.publish !== false && (m.chronology_kind === "edad" || /^(Edad-|Fin-de-la-Segunda-Era|Crisis-del-Orden)/i.test(String(f.slug).split("/").pop() ?? ""))
  }).map(f => ({ url: resolveRelative(fileData.slug!, f.slug!), title: String(f.frontmatter?.title ?? f.slug) }))
  return h("section", { class: "arkeoficta-timeline", "aria-label": "Cronología navegable", "data-sources": JSON.stringify(sources) }, h("h2", null, "Explorar la cronología"))
}
Timeline.css = "\n.arkeoficta-timeline{border:1px solid var(--lightgray);border-radius:8px;padding:1rem;margin:1.5rem 0;background:var(--light);color:var(--dark)}\n.at-controls{display:flex;flex-wrap:wrap;gap:.6rem;align-items:end;margin:.7rem 0}.at-controls label{display:flex;flex-direction:column;gap:.2rem;min-width:0;font-size:.8rem}.at-controls input,.at-controls select,.at-controls button{max-width:100%;min-width:0;padding:.45rem;background:var(--light);color:var(--dark);border:1px solid var(--gray);border-radius:4px}.at-controls select{max-width: min(100%, 22rem)}.at-controls input[type=number]{width:7rem}.at-axis{padding:1rem .5rem}.at-track{height:2px;background:var(--gray);position:relative;margin:1rem 0}.at-dot{position:absolute;top:-5px;width:12px;height:12px;border:0;border-radius:50%;background:var(--secondary);transform:translateX(-50%);cursor:pointer;padding:0}.at-labels{display:flex;justify-content:space-between;font-size:.8rem}.at-list{max-height:34rem;overflow:auto}.at-event{display:grid;grid-template-columns:minmax(5rem,8rem) 1fr;gap:.8rem;padding:.8rem 0;border-top:1px solid var(--lightgray)}.at-date{color:var(--secondary);font-weight:600}.at-event small{display:block;color:var(--gray);margin:.2rem 0}.at-event p{margin:.25rem 0;font-size:.9rem}.at-event a{font-weight:700}@media(max-width:600px){.at-event{grid-template-columns:1fr;gap:.2rem}}\n"
Timeline.afterDOMLoaded = "\n(() => {\nasync function init() {\n const host=document.querySelector('.arkeoficta-timeline'); if(!host||host.dataset.ready)return;\n const article=document.querySelector('article'); if(!article)return;\n host.dataset.ready='loading';\n const status=document.createElement('p');status.textContent='Cargando acontecimientos de las edades…';host.append(status);\n const rows=[]; const seen=new Set();\n const ageOrder=['Fin de la Segunda Era','Edad de la Primordia Inter Bellum','Edad de la Primordia Imperial','Edad del Enjendaramiento','Edad de la Calma','Edad del Albedrío Presburriano','Edad de los Principados'];\n const canonicalAge=(name)=>{const n=name.replace(/-/g,' ').toLocaleLowerCase();if(n.includes('crisis del orden anélico'))return ageOrder[6];return ageOrder.find(a=>n.includes(a.toLocaleLowerCase()))||'';};\n const categoryNames=['Apertura','Asesinato','Catástrofe','Conflicto','Crisis','Destrucción','Diplomacia','Economía','Fundación','Guerra','Infraestructura','Instituciones','Memoria','Política','Reconquista','Religión','Retirada','Revolución','Seguridad','Sucesión','Tratado','Transición','Comercio','Magia','Sociedad','Otros'];\n const categoryMap=new Map(categoryNames.map(n=>[n.toLocaleLowerCase(),n]));\n function collect(article, sourceAge, base){let age=canonicalAge(sourceAge||'');\n for(const node of article.querySelectorAll('h2, li')){\n if(node.tagName==='H2'){if(!sourceAge)age=canonicalAge(node.textContent.trim());continue;}\n const strong=node.querySelector(':scope > strong, :scope > p > strong'); if(!strong)continue;\n const m=strong.textContent.match(/^(.*?)\\s*·\\s*(.*?)\\s+—\\s+(.+)$/); if(!m)continue;\n const date=m[1], nums=date.match(/\\d+/g); if(!nums)continue;\n const sign=/\\bAE\\b/.test(date)?-1:1;\n const start=sign*Number(nums[0]), end=nums.length>1?sign*Number(nums[1]):start;\n const tail=node.textContent.slice(strong.textContent.length).replace(/^\\s*·\\s*/,'').trim();\n const category=categoryMap.get(tail.split('.')[0].trim().toLocaleLowerCase())||'Otros';\n const key=[Math.min(start,end),Math.max(start,end),m[3].normalize('NFC').trim().toLocaleLowerCase()].join('|'); if(seen.has(key))continue;seen.add(key);\n const link=strong.querySelector('a')?.cloneNode(true); if(link&&base){const href=link.getAttribute('href');if(href)link.setAttribute('href',new URL(href,base).href);}\n rows.push({age,date,other:m[2],title:m[3],start:Math.min(start,end),end:Math.max(start,end),tail,category,link});\n }\n }\n const sources=JSON.parse(host.dataset.sources||'[]');\n const results=await Promise.allSettled(sources.map(async source=>{\n const response=await fetch(new URL(source.url,document.baseURI));if(!response.ok)throw Error(response.status);\n const doc=new DOMParser().parseFromString(await response.text(),'text/html');const body=doc.querySelector('article');if(!body)throw Error('article missing');\n return {body,source,base:response.url};\n }));\n if(!host.isConnected)return;\n for(const result of results)if(result.status==='fulfilled'){const {body,source,base}=result.value;collect(body,source.title,base);}\n collect(article,'',document.baseURI);\n const failures=results.filter(r=>r.status==='rejected').length;\n status.textContent=failures?failures+' fichas de edades no se pudieron cargar. Se muestran las disponibles.':'';\n if(!failures)status.remove();\n if(!rows.length){status.textContent='No se encontraron acontecimientos fechados.';if(!status.isConnected)host.append(status);return;}host.dataset.ready='1';\n const el=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n};\n const controls=el('div');controls.className='at-controls';\n const select=(label,items)=>{const wrap=el('label',label);const s=el('select');for(const [v,t] of items){const o=el('option',t);o.value=v;s.append(o)}wrap.append(s);controls.append(wrap);return s};\n const ages=select('Edad',[['','Todas'],...ageOrder.map(a=>[a,a])]);\n const cats=select('Categoría',[['','Todas'],...Array.from(new Set(rows.map(r=>r.category))).sort().map(a=>[a,a])]);\n const cal=select('Calendario',[['imperial','Imperial'],['iserbita','Iserbita']]);\n const search=el('input');search.type='search';search.placeholder='Buscar acontecimientos';search.setAttribute('aria-label','Buscar acontecimientos');controls.append(search);\n const bounds=el('div');bounds.className='at-controls';const lo=Math.min(...rows.map(r=>r.start)),hi=Math.max(...rows.map(r=>r.end));\n const field=(label,val)=>{const w=el('label',label);const n=el('input');n.type='number';n.value=val;w.append(n);bounds.append(w);return n};\n const from=field('Desde',lo),to=field('Hasta',hi);const reset=el('button','Restablecer');reset.type='button';bounds.append(reset);\n const count=el('p');count.setAttribute('aria-live','polite');const axis=el('div');axis.className='at-axis';const list=el('div');list.className='at-list';\n host.append(controls,bounds,count,axis,list);\n let offset=0;\n function render(){\n const a=Number(from.value)-offset,b=Number(to.value)-offset,q=search.value.toLocaleLowerCase();\n const found=rows.filter(r=>(!ages.value||r.age===ages.value)&&(!cats.value||r.category===cats.value)&&r.end>=a&&r.start<=b&&(!q||(r.title+' '+r.tail+' '+r.age).toLocaleLowerCase().includes(q))).sort((x,y)=>x.start-y.start);\n count.textContent=found.length ? found.length+' acontecimientos' : 'No hay acontecimientos fechados que coincidan con los filtros.';axis.replaceChildren();list.replaceChildren();\n if(!Number.isFinite(a)||!Number.isFinite(b)||a>b){count.textContent='Intervalo no válido';return}\n const track=el('div');track.className='at-track';axis.append(track);\n const labels=el('div');labels.className='at-labels';labels.append(el('span',String(a+offset)),el('span',String(b+offset)));axis.append(labels);\n for(const r of found){\n const item=el('div');item.className='at-event';const date=el('span',offset?r.other:r.date);date.className='at-date';item.append(date);\n const body=el('div');const title=r.link? r.link.cloneNode(true):el('strong',r.title);title.textContent=r.title;body.append(title,el('small',r.age),el('p',r.tail));item.append(body);list.append(item);\n const dot=el('button');dot.type='button';dot.className='at-dot';dot.title=r.title;dot.setAttribute('aria-label',r.title);dot.style.left=(100*Math.max(0,Math.min(1,(r.start-a)/Math.max(1,b-a))))+'%';dot.onclick=()=>item.scrollIntoView({block:'nearest',behavior:'smooth'});track.append(dot);\n }\n }\n for(const n of [ages,cats,search,from,to])n.addEventListener('input',render);\n cal.addEventListener('change',()=>{const next=cal.value==='iserbita'?182:0;from.value=Number(from.value)+next-offset;to.value=Number(to.value)+next-offset;offset=next;render()});\n reset.onclick=()=>{ages.value=cats.value=search.value='';from.value=lo+offset;to.value=hi+offset;render()};render();\n}\ndocument.addEventListener('nav',init);document.addEventListener('render',init);init();\n})();\n"


const Gallery: QuartzComponent = ({fileData, allFiles}) => {
 if (!fileData.slug || ![String(fileData.slug).split("/").pop() ?? "", String(fileData.frontmatter?.title ?? "")].some(s => normalize(s) === "galeria de personajes")) return null
 const people = allFiles.flatMap(f => {
 const m = f.frontmatter as Record<string,unknown> | undefined
 if (!f.slug || !m || m.publish === false || m.unlisted || m.password || m.draft || (!m.character_type && !normalize(String(f.slug).split("/")[0]).startsWith("personajes y protagonistas")) || /(?:^|\/)Test$/i.test(String(f.slug))) return []
 const title = String(m.title ?? String(f.slug).split("/").pop()?.replace(/-/g," "))
 const campaigns = values(m.campana)
 return [{title, campaigns, status: values(m.estado_vital)[0], summary: values(m.resumen)[0], aliases:values(m.aliases), url:resolveRelative(fileData.slug!,f.slug)}]
 }).sort((a,b)=>a.title.localeCompare(b.title,"es"))
 const campaigns = [...new Set(people.flatMap(p=>p.campaigns))].sort()
 return h("section",{class:"af-gallery"},h("div",{class:"af-filters"},h("input",{type:"search",placeholder:"Buscar personaje…","aria-label":"Buscar personaje"}),h("select",{"aria-label":"Campaña"},h("option",{value:""},"Todas las campañas"),...campaigns.map(c=>h("option",{value:c},c))),h("label",null,h("input",{type:"checkbox"})," Solo con retrato")),h("p",{class:"af-count","aria-live":"polite"},people.length+" personajes"),h("div",{class:"af-grid"},...people.map(p=>h("a",{class:"af-person internal",href:p.url,"data-search":[p.title,...p.aliases,p.summary,p.status].join(" "),"data-campaign":p.campaigns.join("|")},h("div",{class:"af-portrait"},"Sin retrato"),h("div",{class:"af-person-info"},h("strong",null,p.title),p.status?h("small",null,p.status):null,p.summary?h("small",null,p.summary):null)))))
}
Gallery.css = ".af-gallery{margin:1rem 0}.af-filters{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}.af-filters input[type=search],.af-filters select{padding:.55rem;border:1px solid var(--gray);border-radius:5px;background:var(--light);color:var(--dark);max-width:100%}.af-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,165px),1fr));gap:1rem}.af-grid .af-person{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--lightgray);border-radius:7px;background:var(--light);text-decoration:none;padding:0}.af-grid .af-person[hidden]{display:none}.af-person:hover{border-color:var(--secondary)}.af-portrait{aspect-ratio:3/4;background:color-mix(in srgb,var(--secondary) 10%,var(--light));display:grid;place-items:center;color:var(--gray);font-size:.85rem;overflow:hidden}.af-portrait img{width:100%;height:100%;object-fit:cover;margin:0;border-radius:0}.af-person-info{padding:.7rem;display:flex;flex-direction:column;gap:.35rem}.af-person-info small{color:var(--darkgray);font-weight:400;line-height:1.35;overflow-wrap:anywhere}.af-person-info strong{overflow-wrap:anywhere}.af-count{font-size:.85rem;color:var(--darkgray)}"
Gallery.afterDOMLoaded = "(()=>{function init(){const root=document.querySelector('.af-gallery');if(!root||root.dataset.ready)return;root.dataset.ready='1';const q=root.querySelector('input[type=search]'),campaign=root.querySelector('select'),only=root.querySelector('input[type=checkbox]'),count=root.querySelector('.af-count'),cards=[...root.querySelectorAll('.af-person')];const norm=s=>s.normalize('NFD').replace(/\\p{Diacritic}/gu,'').toLowerCase();function filter(){let n=0;for(const c of cards){c.hidden=!(norm(c.dataset.search).includes(norm(q.value))&&(!campaign.value||c.dataset.campaign.split('|').includes(campaign.value))&&(!only.checked||c.dataset.portrait==='yes'));if(!c.hidden)n++}count.textContent=n+' personajes'}for(const x of [q,campaign,only])x.addEventListener('input',filter);const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);load(e.target)}},{rootMargin:'500px'});let queue=[],active=0;function load(c){if(c.dataset.loading)return;c.dataset.loading='1';queue.push(c);pump()}function pump(){while(active<5&&queue.length){const c=queue.shift();active++;(async()=>{try{const res=await fetch(c.href);if(!res.ok)return;const doc=new DOMParser().parseFromString(await res.text(),'text/html');const img=doc.querySelector('article .callout[data-callout=\"infobox\"] img, article .callout[data-callout^=\"infobox-\"] img');if(!img)return;const src=img.getAttribute('src');if(!src)return;const picture=document.createElement('img');picture.alt='';picture.decoding='async';picture.onload=()=>{c.querySelector('.af-portrait').replaceChildren(picture);c.dataset.portrait='yes';filter()};picture.src=new URL(src,res.url).href}catch{}finally{active--;pump()}})()}}for(const c of cards)observer.observe(c);only.addEventListener('change',()=>{if(only.checked)for(const c of cards)load(c)});filter()}document.addEventListener('nav',init);document.addEventListener('render',init);init()})();"

const config = await loadQuartzConfig()
config.plugins.emitters.push(Owlbear())
export const layout = await loadQuartzLayout()
const content = layout.byPageType.content ?? {}
layout.byPageType.content = { ...content, beforeBody: [...(content.beforeBody ?? layout.defaults.beforeBody ?? []), Timeline, Gallery], afterBody: [...(content.afterBody ?? layout.defaults.afterBody ?? []), RelatedArticles] }
const dispatcher = config.plugins.emitters.findIndex(e => e.name === "PageTypeDispatcher")
if (dispatcher >= 0) config.plugins.emitters[dispatcher] = PageTypeDispatcher(layout)
export default config
