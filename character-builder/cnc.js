// The C&C catalog uses stable IDs. Never serialize the builder's array offsets.
const cnc=BRIDGE_DATA
const bindings=data.map(x=>cnc.nodes.find(n=>n.tree===trees[x.t]&&n.name===x.name))
const byCnc=new Map(bindings.map((n,i)=>[n?.id,data[i]]))
const workshopId=cnc.workshop
let baseRecord=null,baseHero=null,preview=null
function ensure(ok,message){if(!ok)throw Error(message)}
function objectValue(v){return v&&typeof v==='object'&&!Array.isArray(v)}
function readRecord(value){
 ensure(objectValue(value)&&value.schema===1&&value.ruleset==='arkeoficta'&&objectValue(value.build)&&Array.isArray(value.build.recs)&&objectValue(value.config),'Choose a character exported with ArkeoFicta active in C&C. The ruleset file belongs in Ruleset library.')
 ensure(value.build.recs.length<=1000&&(!value.items||Array.isArray(value.items)),'Invalid character record.')
 return value
}
function convertRecord(value){
 const r=readRecord(value),list=[],known=[],meta=r.arkeoBuilder||{}
 let path=null
 for(const [index,rec] of r.build.recs.entries()){
 ensure(objectValue(rec)&&!rec.via,'Unsupported purchase at position '+(index+1))
 if(rec.id===workshopId){
 ensure(plans.some(p=>p.name===rec.o)&&!known.includes(rec.o)&&known.length<3,'Invalid Workshop option')
 known.push(rec.o);continue
 }
 const x=byCnc.get(rec.id)
 ensure(x,'Unknown skill: '+String(rec.id))
 if(heroes[x.t]){ensure(path===null||path===x.t,'Mixed personal paths');path=x.t}
 const m=bindings[x.id],saved=objectValue(rec.arkeo)?rec.arkeo:{}
 const f={id:x.id,label:String(rec.o??saved.label??''),spellClass:'',spell:0,base:[0,1,2,3].includes(saved.base)?saved.base:0,pay:['Auto','Minor','Major','Split'].includes(saved.pay)?saved.pay:'Auto'}
 if(m.option||m.optionText)ensure(typeof rec.o==='string'&&rec.o.trim()&&(!m.option||m.option.includes(rec.o)),'Invalid option for '+x.name)
 if(m.from){
 ensure(Number.isInteger(rec.lv)&&rec.lv>=0&&rec.lv<=9&&knownClasses(list).includes(rec.o),'Invalid class or level for Learn Spell')
 f.spell=rec.lv;f.spellClass=rec.o;f.slots=rec.lv;f.label=String(rec.spell?.name||saved.label||'')
 }
 const st=status(x,list,f)
 ensure(!st.lock&&!st.cap,'Check requirements or purchase order for '+x.name+'. Nothing was imported.')
 list.push({...st.p,cncPick:rec})
 }
 ensure(!known.length||list.some(p=>data[p.id].name==='Working Prototype'),'Workshop requires Working Prototype')
 const h=path??(Object.hasOwn(heroes,meta.hero)&&Number.isInteger(meta.hero)?meta.hero:hero)
 const lv=Number.isInteger(meta.level)&&meta.level>=1&&meta.level<=20?meta.level:level
 return {r,h,lv,list,known,meta,minimum:minLevel(list)}
}
function applyRecord(v){

 if(hero!==v.h)switchTo(v.h)
 baseRecord=v.r;baseHero=hero
 level=v.lv;picks=v.list;tree=hero;filter='';inputs={};historyList=[]
 pure=v.meta.pure===true&&has(upgrades[0])
 ability=['Strength','Dexterity','Wisdom','Intelligence','Charisma'].includes(v.meta.ability)?v.meta.ability:'Wisdom'
 bench=sanitizeBench({known:v.known,built:v.meta.built,slot:v.meta.slot})
 test=!allocate(picks,level).ok
 $('character').value=String(v.meta.name||('C&C '+(v.r.characterId||heroes[hero]))).slice(0,60)
 draw()
 say('Imported '+picks.length+' picks · '+heroes[hero]+(test?' · Check level in Test mode':''))
}
function exportRecord(){
 ensure(!test&&valid(picks)&&allocate(picks,level).ok,'Switch to Build with a valid level and purchases before exporting.')
 const recs=[]
 for(const p of picks){
 const n=bindings[p.id],x=data[p.id]
 ensure(n,'No C&C mapping for '+x.name)
 const r={...p.cncPick,id:n.id}
 if(n.optionText||n.option){
 r.o=p.label||n.option?.[0]
 if(!r.o)r.o=prompt(x.name+' · '+n.optionText,p.label||'')?.trim()
 ensure(r.o&&(!n.option||n.option.includes(r.o)),'Enter a valid option for '+x.name)
 }
 if(n.from){
 r.o=p.spellClass||knownClasses(picks)[0];r.lv=Number(p.spell||0)
 ensure(r.o&&knownClasses(picks).includes(r.o),'Choose an initiated class for '+x.name)
 }
 if(!r.spell&&n.from&&baseHero===hero&&baseRecord){
 const match=baseRecord.build.recs.find(old=>old.id===r.id&&old.o===r.o&&old.lv===r.lv&&old.spell?.name===p.label)
 if(match)r.spell=match.spell
 }
 r.arkeo={label:p.label,base:p.base,pay:p.pay}
 recs.push(r)
 }
 for(const o of bench.known)recs.push({id:workshopId,o})
 const base=baseHero===hero&&baseRecord?baseRecord:{characterId:0,config:{replacements:{skills:{},tools:{}},specializations:{},points:{}},items:[],uses:{}}
 return {...base,schema:1,ruleset:'arkeoficta',rulesetVersion:cnc.version,rulesetName:cnc.name,
 build:{lang:{base:null,extra:[]},...base.build,recs},
 arkeoBuilder:{hero,name:$('character').value,level,ability,pure,built:bench.built,slot:bench.slot}}
}
function cncMessage(t){$('cncNote').textContent=t}
$('transfer').onclick=()=>{
 $('cncVersion').textContent='Beta 0.5.1 · '+cnc.version
 $('cncPath').textContent=heroes[hero]+' · '+picks.length+' picks'
 $('cncBase').hidden=$('cncApply').hidden=true
 cncMessage(baseHero===hero&&baseRecord?'Using C&C record #'+baseRecord.characterId+' as the base in this session.':'No base record. Use a fresh test character or import a backup first.')
 $('cncDialog').showModal()
}
$('cncFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return
 preview=null;$('cncBase').hidden=$('cncApply').hidden=true
 try{
 ensure(file.size<=4194304,'File too large')
 const v=convertRecord(JSON.parse((await file.text()).replace(/^\uFEFF/,'')))
 preview=v
 cncMessage(heroes[v.h]+' · '+v.list.length+' picks · '+v.known.length+' schematics · Minimum level '+v.minimum+'. '+(v.r.rulesetVersion!==cnc.version?'Different ruleset version. ':'')+'Replace local plan overwrites the saved '+heroes[v.h]+' plan. Verify the level, sheet proficiencies and external requirements.')
 $('cncApply').hidden=false; $('cncBase').hidden=v.h!==hero
 }catch(err){cncMessage(err.message)}
}
$('cncBase').onclick=()=>{
 if(!preview||preview.h!==hero)return
 baseHero=hero;baseRecord=preview.r;preview=null
 $('cncApply').hidden=$('cncBase').hidden=true
 cncMessage('Keeping your wiki purchases. Using record #'+baseRecord.characterId+' for inventory, uses and other systems. Only export to the same character.')
}
$('cncApply').onclick=()=>{if(preview){applyRecord(preview);preview=null;$('cncDialog').close()}}
$('cncExport').onclick=()=>{
 try{
 const r=exportRecord()
 const mode=baseHero===hero&&baseRecord?'Based on record #'+r.characterId+'. Use only with that character.':'Fresh record. Existing items, counters and parked systems may be lost.'
 if(!confirm(mode+' C&C replaces the record. Back up your sheet first. Confirm spells and prerequisites in C&C. Continue?'))return
 const link=document.createElement('a');link.download=($('character').value||heroes[hero]).replace(/[^\p{L}\d_-]/gu,'-')+'-CNC.json'
 link.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
 cncMessage('Character file created. Use Import JSON in C&C, not Ruleset library.')
 }catch(err){cncMessage(err.message)}
}
