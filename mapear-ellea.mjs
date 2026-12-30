// Run in a fresh checkout. The input directory is never modified.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const root=process.cwd()
const yaml=createRequire(path.join(root,'package.json'))('yaml')
const config=yaml.parse(fs.readFileSync('quartz.config.yaml','utf8'))
assert(config.configuration.ignorePatterns.includes('Arkeo Skill Trees/**'),'Falta la exclusión de Skill Trees')
const routes=JSON.parse(fs.readFileSync(new URL('./rutas-ellea.json',import.meta.url)))
const source=process.argv[2]||'content', out=process.argv[3]||'ellea-mapped'
const key=s=>s.normalize('NFC').toLowerCase()
const old=new Set(Object.values(routes)), seen=new Set(), jobs=[]
function map(s){
 if(Object.hasOwn(routes,s))return routes[s]
 if(old.has(s))return s
 if(/^WIKI\/HANDOUTS\//.test(s))return s.replace(/^WIKI\/HANDOUTS\//,'handouts/')
 if(/^WIKI\//.test(s))return s.slice(5)
 if(/^attachments\/(TEMPLATES|Excalidraw)\//.test(s))return s.slice(12)
 return s
}
// Static routes keep historical URLs. Syncer sends new wiki notes under WIKI/.
function publicNote(file,rel,dest){
 const known=Object.hasOwn(routes,rel)||old.has(rel)
 if(!known && !rel.startsWith('WIKI/'))return false
 if(!known && old.has(dest))throw Error('Ruta histórica reservada: '+dest)
 const header=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').match(/^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m)
 if(!header || header.index!==0)return false
 let meta
 try{meta=yaml.parse(header[1])}catch{throw Error('Cabecera YAML inválida: '+rel)}
 return meta?.publish===true && !meta.private && !meta.draft
}
function walk(dir,base=''){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  const rel=base+f.name, file=path.join(dir,f.name)
  assert(!f.isSymbolicLink(),rel)
  if(f.isDirectory()){walk(file,rel+'/');continue}
  const dest=map(rel)
  const restricted=/(^|\/)(?:\.[^/]*|privad[ao]s?|private|templates|plantillas|OBSIDIAN PLANS)(\/|$)/i
  const homepage=rel==='OBSIDIAN PLANS/index.md' && dest==='index.md'
  // Previously approved public illustrations live in Obsidian's template directory.
  const illustration=Object.hasOwn(routes,rel) && rel==='attachments/'+dest &&
   /^(?:Excalidraw\/)?TEMPLATES\/SAVE FOLDER\/[^/.][^/]*\.(?:png|jpe?g|gif|webp)$/i.test(dest)
  if(!illustration && ((!homepage && restricted.test(rel))||restricted.test(dest)))continue
  if(/\.md$/i.test(rel)&&!publicNote(file,rel,dest))continue
  assert(!/(^|\/)privadas(\/|$)/i.test(dest),'Ruta privada: '+rel)
  assert(!/\.base$/i.test(dest),'Base no autorizada en content: '+rel)
  assert(!/\.excalidraw(?:\.md)?$/i.test(dest),'Dibujo sin revisar: '+rel)
  assert(!/[\\:]/.test(dest)&&!dest.split('/').some(x=>['','.','..'].includes(x)),dest)
  assert(!seen.has(key(dest)),'Colisión, revisar las dos versiones de '+dest)
  seen.add(key(dest))
  if(/skill trees/i.test(dest))assert(dest.startsWith('Arkeo Skill Trees/'),dest)
  jobs.push({file,dest})
 }
}
walk(source)
for(const [rel,dest] of Object.entries(routes)){
 if(rel.startsWith('attachments/') && /\/TEMPLATES\/SAVE FOLDER\/.*\.(png|jpe?g|gif|webp)$/i.test(rel)
    && fs.existsSync(path.join(source,rel)))assert(seen.has(key(dest)),'Ilustración omitida: '+dest)
}
// The public base is versioned outside Syncer's content folder. Never enable
// vault-wide Bases export: other databases must not enter the repository.
const baseDest='DATABASES/ARKEOFICTA ENTRADAS.base'
const baseFile='ellea-assets/ARKEOFICTA ENTRADAS.base'
assert(fs.statSync(baseFile).isFile() && !fs.lstatSync(baseFile).isSymbolicLink())
assert(!seen.has(key(baseDest)), 'Base duplicada en content')
jobs.push({file:baseFile,dest:baseDest})
for(const name of ['index.md','DATABASES/ARKEOFICTA ENTRADAS.base',...Object.values(routes).filter(x=>x.startsWith('Arkeo Skill Trees/'))])
 assert(jobs.some(j=>j.dest===name),'Falta '+name)
fs.mkdirSync(out)
for(const {file,dest} of jobs){
 const to=path.join(out,dest)
 fs.mkdirSync(path.dirname(to),{recursive:true})
 if(!/\.md$/i.test(dest)){fs.copyFileSync(file,to);continue}
 const md=fs.readFileSync(file,'utf8')
 const mapped=md.replace(/(\[\[)([^\]|#\n]+?)(\\?)(?=[|#\]])/g,(all,start,target,esc)=>{
  if(!target.includes('/'))return all
  const ext=target.endsWith('.md')?'':'.md'
  const result=Object.hasOwn(routes,target+ext)?routes[target+ext].slice(0,ext?-3:undefined):map(target)
  return start+result+esc
 })
 fs.writeFileSync(to,mapped)
}
console.log('Ellea: '+jobs.length+' archivos preparados en '+out)
