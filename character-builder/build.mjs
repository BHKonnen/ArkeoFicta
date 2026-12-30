import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const here=path.dirname(fileURLToPath(import.meta.url))
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'').trim()
const trees=[
  "Martial Mastery",
  "Scholar Mastery",
  "Social Mastery",
  "The Art of Piracy",
  "The Path of IJI",
  "The Way of Eileen",
  "The Way of Altano",
  "The Way of Giovanny", "Maneuvers", "The Way of Fabio", "Albedrío Combat Arts", "Mejanomagëia"
]
const files=[
  "Common Masteries/Martial Mastery.md",
  "Common Masteries/Scholar Mastery.md",
  "Common Masteries/Social Mastery.md",
  "Albedrío Traditional Combat Arts/The Art of Piracy.md",
  "Personal Paths/The Path of IJI.md",
  "Personal Paths/The Way of Eileen.md",
  "Personal Paths/The Way of Altano.md",
  "Personal Paths/The Way of Giovanny.md", "Common Masteries/Maneuvers.md", "Personal Paths/The Way of Fabio.md", "Albedrío Traditional Combat Arts/Albedrío Combat Arts.md", "Arts/Ars Magëia/Mejanomagëia.md"
]
function readElements(input,cards){
 const f=path.join(input,'Arkeo Skill Trees','Arts','Ars Magëia','Prima Magëia.md')
 if(!fs.existsSync(f))return null
 const md=read(f)
 if(!/^---\n[\s\S]*?\n---/.exec(md)?.[0].match(/^publish: true\s*$/m))return null
 const sections=new Map(md.split(/^## /m).slice(1).map(s=>[s.split('\n')[0],s]))
 const clean=s=>s.trim().replaceAll('**','')
 const entries=section=>sections.get(section).split(/^### /m).slice(1).map(block=>{
  const [name,meta,...body]=block.trim().split(/\n\n+/)
  return [name,clean(body.join('\n\n')),clean(meta)]
 })
 const core=sections.get('Prima Magëia · Core rules')
 const costs=[core,...core.split(/^### /m).slice(1)].map(s=>Number(s.match(/\*\*(\d+) pt/)[1]))
 const basic=clean(core.split(/^### /m)[0].split(/\n\n+/).slice(2).join('\n\n'))
 const art=Object.fromEntries(Object.entries(cards).filter(([k])=>k.startsWith('Elementalism/')).map(([k,v])=>[k.slice(13),v]))
 const E=[['Fire','Fire','#ff9974',"Chandra's Incinerator"],['Water','Cold','#85daff','Frost Titan'],['Wind','Lightning','#cab0ff','Lightning Elemental'],['Earth','Thunder','#eecd81','Earth Elemental']].map(row=>[...row,...entries(row[0])])
 for(const row of E)row[4][3]=row[4][1].split('\n\n').slice(1).join('\n\n').split('\n\nWaterborne.')[0]
 const shared=entries('Specialization and Fusion').map(([n,t,m])=>[n,parseInt(m)||0,m,t])
 const imgs=['Steam Vents','Electrolyze','Magma Jet',"Storm's Wrath",'Mudslide','Sandstorm']
 const F=entries('Fusion index').map(([n,t,m],i)=>{
  let [a,b]=m.split(' · ')[0].split(' + ').map(s=>E.findIndex(e=>e[0]===s))
  return [a,b,n,imgs[i],t]
 })
 if(E.some(e=>e.length!==8||!art[e[3]])||shared.length!==4||F.length!==6||F.some(([a,b,n,img])=>a<0||b<0||a===b||!art[img]))throw Error('Check Prima Magëia headings and card references')
 return {E,F,basic,shared,art,costs}
}

export function buildCharacterBuilder(input,output){
 const cards=JSON.parse(read(path.join(here,'cards.json')))
 const data=[],groups=[],plans=[]
 trees.forEach((tree,t)=>{
 const file=path.join(input,'Arkeo Skill Trees',files[t])
 groups[t]=[]
 if(!fs.existsSync(file))return
 const md=read(file).replace(/%%[\s\S]*?%%/g,'')
 if(!/^---\n[\s\S]*?\n---/.exec(md)?.[0].match(/^publish: true\s*$/m))return
 groups[t]=[]
 if(t===11){
  const workshop=md.split(/^### Workshop *$/m)[1]?.split(/^## /m)[0]||''
  for(const entry of workshop.split(/^#### /m).slice(1)){
   const [name,...lines]=entry.trim().split('\n')
   const match=lines.join('\n').trim().match(/^\*\*(.+?)\*\* · ([\s\S]+)/)
   if(!match||plans.some(x=>x.name===name))throw Error('Invalid schematic: '+name)
   plans.push({name,action:match[1],text:match[2],card:cards['Workshop/'+name]||cards['Mejanomagëia/Working Prototype']})
  }
 }
 if(t===8){
  let section='',category=''
  for(const chunk of md.split(/^(?=#{2,4} )/m)){
   let [heading,...rest]=chunk.split('\n')
   if(heading.startsWith('## ')){section=heading.slice(3);continue}
   if(!['Superiority Dice','Basic Maneuvers','Specialized Maneuvers'].includes(section))continue
   if(heading.startsWith('### ')){
    category=heading.slice(4)
    if(category!=='Martial Superiority')continue
   }
   const name=heading.replace(/^#+ /,''),[meta,...rules]=rest.join('\n').trim().split('\n')
   const root=name==='Martial Superiority',path=section==='Superiority Dice'&&!root
   const branch=section==='Superiority Dice'?section:category
   if(!groups[t].includes(branch))groups[t].push(branch)
   const kind=section==='Basic Maneuvers'?'Training':'Minor'
   const pool=root?'2d6':path?meta.match(/\d+d\d+/)[0]:null
   const spec=path?name.split(' ')[0]:null
   const requires=root?[]:[path?meta.match(/Requires \[\[#([^|]+)/)[1]:'Martial Superiority']
   const use=pool?'':meta.split(' · ').at(-2)
   const text=(use?use+' · ':'')+rules.join('\n').trim().replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replaceAll('**','').replace(/\n\n\*Freedom Update Legacy.*$/,'')
   const card=cards['Maneuvers/'+name]||cards['Maneuvers/Martial Superiority']
   data.push({id:data.length,t,branch,name,type:kind,card,spec,pool,use,text,requires,ranks:[Number(meta.match(/\d+/)[0])],gates:[[Number(meta.match(/(\d+)\+ spent/)?.[1]||0),0]],unique:meta.includes('★ Unique'),cap:false})
  }
  return
 }

 for(const sec of md.split(/^## /m).slice(1)){
 let branch=sec.split('\n')[0].trim()
 if(['Path map','Skill map','Consulta rápida'].includes(branch))continue
 groups[t].push(branch)
 for(const block of sec.split(t===5?/^#{3,4} /m:/^### /m).slice(1)){
 const name=block.split('\n')[0].trim()
 if(['Battle Master Initiate','Die Progression','Learn Maneuver'].includes(name))continue
 let body=block.slice(name.length).trim().split('> [!note]')[0].replace(/^> ?/gm,'').trim()
 const meta=body.split('\n')[0],ranks=meta.match(/\d+(?:\/\d+)*/)[0].split('/').map(Number)
 const requires=[...body.matchAll(/^.*?Requires.*$/gm)].flatMap(m=>[...m[0].matchAll(/\[\[#([^|\]]+)(?:\||\]\])/g)].map(v=>v[1])).filter(v=>!['Path map','Skill map','Consulta rápida'].includes(v))
 const type=(t===3||t===10)?'Art':t>=4?'Major':/training/i.test(meta)?'Training':'Minor'
 const repeat=meta.includes('repeatable'),per=meta.includes('per rank')
 const gates=ranks.map(()=>[0,0])
 for(let l of body.split('\n').filter(l=>/Requires|Investment|^\*\*\d/.test(l))){
 for(let m of l.matchAll(/(?:(?:step|take) (\d+): )?(\d+) pts in ([^,·\n]+)/gi)){
 let idx=m[1]?+m[1]-1:0
 if(!gates[idx])throw Error(name+l)
 gates[idx][m[3].trim()==='tree'?0:1]=+m[2]
 }}
 let text=body.slice(meta.length).replace(/^\*\*(Requires|Unlocks|Investment):.*$|^Requires (step |take |\d+ pts).*$/gm,'').replaceAll('\\.','.').replaceAll('**','').replaceAll('#### ','').replaceAll('*','').replaceAll('_','').replace(/\n{3,}/g,'\n\n').trim()

 if(t===7){
 const intro=sec.split(/^### /m)[0].split('\n').filter(l=>l.startsWith('**')).join('\n').replaceAll('**','').replace('[[Maneuvers|Superiority Dice]]','Superiority Dice')
 if(intro&&['The Smallest Shepherds','The First Chime','A Bell for the Living','The Bell That Rings Twice'].includes(name))text+='\n\n'+intro
 }
 if(t===4&&branch==='Esoteric Magpie')text+='\n\nNarrative draft. Resolve undefined effects with the DM.'
 const card=cards[tree+'/'+name]??Object.entries(cards).find(([key])=>key.startsWith(tree+'/'))?.[1]??Object.values(cards)[0]
 if(data.some(x=>x.t===t&&x.name===name))throw Error(tree+' duplicate '+name)
 data.push({id:data.length,t,branch,name,type,ranks,repeat,per,gates,requires:[...new Set(requires)],text,card,cap:meta.includes('Capstone')||(t===10&&gates[0][0]===10)})
 }
 }
 })
 for(const x of data)x.req=x.requires.map(n=>{
 const y=data.find(a=>a.t===x.t&&a.name===n)
 if(!y)throw Error(x.name+' requires missing skill '+n)
 return y.id
 })
 const done=new Set()
 function visit(x,stack=new Set()){
 if(done.has(x))return
 if(stack.has(x))throw Error('Circular requirement at '+x.name)
 stack.add(x)
 x.req.forEach(id=>visit(data[id],stack))
 stack.delete(x)
 done.add(x)
 }
 data.forEach(x=>visit(x))
 const elements=readElements(input,cards)
 const bloodFile=path.join(input,'Arkeo Skill Trees','Arts','Ars Magëia','Haemomagéia.md')
 const blood=fs.existsSync(bloodFile)&&/^---\n[^]*?\n---/.exec(read(bloodFile))?.[0].match(/^publish: true\s*$/m)?read(bloodFile).match(/^# (.+)$/m)?.[1]:null
 const rules=JSON.parse(read(path.join(here,'arkeoficta.json')))
 const bridge={name:rules.name,version:rules.version,workshop:rules.nodes.find(n=>n.name==='Workshop').id,nodes:rules.nodes.map(n=>{
 const options=rules.options[n.option]
 return {id:n.id,name:n.name,tree:rules.trees.find(t=>t.id===n.tree).name,option:Array.isArray(options)?options:options?.values,optionText:n.optionText,from:n.spellChoice?.from}
 })}
 for(const x of data)if(!bridge.nodes.some(n=>n.name===x.name&&n.tree===trees[x.t]))throw Error('Missing C&C mapping for '+x.name)
 const adapter=read(path.join(here,'cnc.js')).replace('BRIDGE_DATA',()=>JSON.stringify(bridge).replaceAll('<','\\u003c'))
 const html=read(path.join(here,'template.html')).replace('CNC_ADAPTER',()=>adapter).replace('CATALOG_JSON',()=>JSON.stringify({trees,data,groups,plans,elements,blood}).replaceAll('<','\\u003c'))
 fs.mkdirSync(output,{recursive:true})
 fs.copyFileSync(path.join(here,'arkeoficta.json'),path.join(output,'arkeoficta.json'))
 fs.writeFileSync(path.join(output,'character-builder.html'),html)
 // Quartz strips .html from internal note links. This page runs outside its SPA.
 const home=path.join(output,'index.html')
 if(fs.existsSync(home)){
 const page=fs.readFileSync(home,'utf8')
 fs.writeFileSync(home,page.replace(/href="\.\/character-builder(?:\.html)?"(?: data-router-ignore="true")*/g,'href="./character-builder.html" data-router-ignore="true"'))
 }
 console.log('Character Builder · '+data.length+' skills')
 return {trees,data,groups,plans,elements}
}
if(process.argv[1]===fileURLToPath(import.meta.url))buildCharacterBuilder(process.argv[2]||'content',process.argv[3]||'public')