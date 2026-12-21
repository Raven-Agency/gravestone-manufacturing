import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {camera,el,find,ids,write,type Stage} from './geometry'

/** One continuous background. Only the original foreground objects have tracks.
 *  Native scrolling determines every intermediate pose, in either direction. */
export function mountStage(resumeId:string|undefined):Stage{
 gsap.registerPlugin(ScrollTrigger)
 const root=el('sequence'),stage=el('vista'),process=el('process')
 const panels=ids.map(el)
 const h=innerHeight
 const {travel,a,b,c,d,stops}=camera(panels.map(e=>e.offsetHeight),h)
 process.style.setProperty('--view',h+'px')
 process.style.setProperty('--travel',travel+'px')
 root.dataset.stage='pinned'
 root.dataset.holds=stops.join(',')
 root.dataset.edges=[a,b,c,d].join(',')
 const track=root
 let origin=track.getBoundingClientRect().top+scrollY
 const faq=el('faq')
 const first=(t:number)=>a+(b-a)*t, second=(t:number)=>c+(d-c)*t

 // ScrollTrigger samples the old flow position before the new hold is
 // restored. During that synchronous mount keep focus in the same chapter.
 let mounting=true
 const resume=panels.findIndex(p=>p.id===resumeId)
 let last=-1,trigger:ScrollTrigger
 let returned:HTMLElement|null=null
 function current(p:number){
   if(mounting&&resume>=0)p=stops[resume]
   const between=(p>first(.12)&&p<first(.88))||(p>second(.09)&&p<second(.88))
   const active=between?3:p<first(.54)?0:p<second(.54)?1:2
   const changed=active!==last
   if(!changed)return
   last=active
   const pane=panels[active]
   if(changed)root.dataset.chapter=pane?.id??'crossing'
   const owner=document.activeElement
   if(owner instanceof HTMLElement&&panels.some((p,i)=>i!==active&&p.contains(owner))){
     returned=owner.tabIndex>=0?owner:null
     stage.focus({preventScroll:true})
   }
   panels.forEach((element,i)=>{if(element.inert!==(i!==active))element.inert=i!==active})
   if(document.activeElement===stage){
     if(returned&&!returned.closest('[inert]')&&returned.isConnected){
       returned.focus({preventScroll:true});returned=null
     }else if(pane){
       pane.focus({preventScroll:true});returned=null
     }
   }
 }
 const context=gsap.context(()=>{
   const tl=gsap.timeline({paused:true,defaults:{ease:'power1.inOut'}})
   // Keep normalization independent of the last text track.
   tl.to({n:0},{n:1,duration:1,ease:'none'},0)
   const query=(selector:string)=>find<HTMLElement>(selector,stage)
   // Two different transitions on one native scroll coordinate. No floating
   // body copy: release the text in place; only the sprig and the paper edge move.
   const tween=(els:Element[],vars:gsap.TweenVars,from:number,to:number)=>{
     if(els.length)tl.to(els,{...vars,duration:to-from},from)
   }
   const fadeIn=(els:Element[],from:number,to:number)=>{
     if(els.length)tl.fromTo(els,{opacity:0},{opacity:1,duration:to-from},from)
   }
   tl.addLabel('service-reading',stops[0]).addLabel('bronze-to-rule',a)
     .addLabel('workshop-reading',stops[1]).addLabel('open-question-folio',c)
     .addLabel('faq-reading',stops[2])
   tl.to(stage,{'--wash':'4%',duration:b-a},a)
     .to(stage,{'--wash':'-2%',duration:d-c},c)
   const sprig=query('#services .relief'),spine=query('#workshop .shelf>.phases')[0]
   const mark=spine.getBoundingClientRect().left
   const sprigBox=sprig[0].getBoundingClientRect()
   tween(query('#services-title,#services>.side-label,#services .tabs,#services .all-services,.work-l,.work-r,#service-detail>.notice'),{opacity:0},first(.12),first(.39))
   tween(sprig,{x:mark-(sprigBox.left+sprigBox.width*.34),scale:.8,rotation:-9,transformOrigin:'34% 88%'},first(.10),first(.66))
   tl.fromTo(sprig,{'--unfold':'100%',opacity:1},{'--unfold':'8%',opacity:0,immediateRender:false,duration:first(.73)-first(.43)},first(.43))
   tl.set(panels[0],{visibility:'hidden'},first(.8))
   tl.fromTo(spine,{'--line-end':0,'--line-show':1,borderLeftColor:'transparent'},
     {'--line-end':1,'--line-show':0,borderLeftColor:getComputedStyle(spine).borderLeftColor,duration:first(.84)-first(.36)},first(.36))
   const rows=query('#workshop .shelf>.phases>li')
   rows.forEach((row,i)=>{
      const f=i/Math.max(1,rows.length-1)
      fadeIn([row],first(.43+.2*f),first(.68+.17*f))
   })
   fadeIn(query('#workshop .lead-column,#workshop .notice,#workshop .extension'),first(.56),first(.86))
   // A broad paper leaf moves up **over** the stationary workshop ledger.
   // The opaque backing is confined to this handoff. The settled canvas
   // remains the original continuous blue ground, including its ruled guides.
   const rise=Math.min(h*.34,Math.max(faq.offsetHeight*.57,panels[1].offsetHeight*.53))
   tl.set(faq,{visibility:'hidden'},0)
     .set(faq,{visibility:'visible'},second(.07))
     .fromTo(faq,{y:rise,clipPath:'inset(0 0 100% 0)'},
       {y:0,clipPath:'inset(0 0 0% 0)',duration:second(.86)-second(.07),ease:'power1.inOut',immediateRender:true},second(.07))
   tl.fromTo(faq,{'--paper':0},{'--paper':1,duration:second(.26)-second(.07)},second(.07))
   tween([panels[1]],{opacity:0},second(.60),second(.84))
   tl.set(panels[1],{visibility:'hidden'},second(.86))
     .to(faq,{'--paper':0,duration:second(.97)-second(.85)},second(.85))
   trigger=ScrollTrigger.create({
     trigger:track,animation:tl,scrub:true,start:'top top',end:()=>'+='+travel,
     onUpdate:self=>current(self.progress),
     onRefresh:self=>{origin=track.getBoundingClientRect().top+scrollY;current(self.progress)}
   })
   current(trigger.progress)
 },stage)
 mounting=false
 return {
   target(id){
     const node=document.getElementById(id)
     const i=panels.findIndex(p=>p===node||!!node&&p.contains(node))
     return i<0?null:origin+stops[i]*travel
   },
   reading(){
     const p=(scrollY-origin)/travel
     if(p<0)return null
     if(p>=1)return null
     const chapter=root.dataset.chapter
     const index=stops.reduce((n,x,i)=>Math.abs(x-p)<Math.abs(stops[n]-p)?i:n,0)
     return {id:chapter&&chapter!=='crossing'?chapter:ids[index]}
   },
   update(){current(trigger.progress)},
   refresh(){
     trigger.refresh()
     trigger.update()
     current(trigger.progress)
   },
   destroy(){
     context.revert()
     for(const p of panels)p.inert=false
     for(const k of ['stage','holds','edges','chapter'])delete root.dataset[k]
     for(const k of ['--view','--travel'])process.style.removeProperty(k)
     write(stage,'--wash','');write(stage,'--rule-in','');write(stage,'--twig-lines','')
   }
 }
}
