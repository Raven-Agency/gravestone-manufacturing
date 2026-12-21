import {gsap} from 'gsap'
import {el,write} from './geometry'

/** One visit to the carving, not an endless unattended moving advert. The
 * viewer gets a short complete light/camera study, then direct manipulation
 * and native scroll remain live. Camera, optics and input own different layers. */
export function daylight(){
 const hero=el('hero'),scene=hero.querySelector<HTMLElement>('.scene')!
 const face=hero.querySelector<HTMLImageElement>('[data-layer=stele]')!
 const lamp=hero.querySelector<HTMLElement>('.raking-light')!
 const life=new AbortController(),{signal}=life
 const mobile=matchMedia('(max-width:760px)').matches
 let visible=true,leaving=false,tl:gsap.core.Timeline
 let remaining=Number(scene.dataset.studyRemaining??4570),started=0,alarm=0
 function rest(){
   if(started)remaining=Math.max(0,remaining-(performance.now()-started))
   started=0;clearTimeout(alarm);scene.dataset.studyRemaining=String(remaining)
 }
 const context=gsap.context(()=>{
   tl=gsap.timeline({paused:true,defaults:{ease:'sine.inOut'},onComplete:()=>{rest();scene.dataset.studied='true';scene.dataset.exposure='rest';lamp.dataset.lamp='rest'}})
   const arc=mobile?2.3:3.1
   tl.addLabel('approach',0)
     .to('.plinth-camera',{xPercent:-arc,scale:mobile?1.034:1.047,duration:1.82},0)
     .to('.chamber-light',{xPercent:9,opacity:.85,duration:1.77},0)
     .to('[data-layer=cast]',{skewX:-19,scaleX:1.10,opacity:.88,duration:1.96},.05)
     .to('[data-layer=inlay-bounce]',{opacity:.79,duration:1.50},.19)
     .fromTo('.raking-light i:first-child b',{xPercent:22,opacity:0},{xPercent:-18,opacity:.88,duration:2.08},.10)
     .fromTo('.raking-light i:last-child b',{yPercent:-57,opacity:0},{yPercent:36,opacity:.76,duration:1.72},.45)
     .addLabel('bronze-catches-light',2.08)
     .to('.raking-light b',{opacity:0,duration:1.4},2.63)
     .to('.plinth-camera',{xPercent:0,scale:1,duration:2.38},2.19)
     .to('[data-layer=cast]',{skewX:0,scaleX:1,opacity:1,duration:2.20},2.29)
     .to('.chamber-light',{xPercent:0,opacity:.28,duration:2.03},2.39)
     .to('[data-layer=inlay-bounce]',{opacity:.45,duration:1.76},2.56)
 },scene)
 function sync(){
   const src=face.currentSrc
   const active=!!src&&face.dataset.quality==='full'&&face.complete&&!!face.naturalWidth
   const ready=!!document.documentElement.dataset.delivery
   const idle=active&&ready&&!leaving&&visible&&!document.hidden&&
     !document.querySelector('dialog[open],textarea:focus,input:focus,select:focus')&&
     scrollY<Math.max(28,scene.clientHeight*.09)
   if(active)write(lamp,'mask-image','url("'+src+'")')
   const state=idle&&!scene.dataset.studied?'run':active?'rest':'off'
   if(lamp.dataset.lamp!==state){lamp.dataset.lamp=state;scene.dataset.exposure=state}
   if(state==='run'){
     if(!started){
       started=performance.now()
       // GSAP compensates for dropped ticks. Keep this voluntary study bounded
       // in real visible time too, even on a heavily loaded machine.
       alarm=window.setTimeout(()=>{tl.progress(1).pause()},remaining)
     }
     tl.play()
   }else{if(started)rest();tl.pause()}
 }
 const io=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync()})
 io.observe(face)
 const ready=new MutationObserver(sync);ready.observe(document.documentElement,{attributes:true,attributeFilter:['data-delivery']})
 for(const event of ['visibilitychange','focusin','focusout','toggle','studio:paint'])document.addEventListener(event,sync,{signal,capture:true})
 window.addEventListener('pagehide',()=>{leaving=true;sync()},{signal})
 window.addEventListener('pageshow',()=>{leaving=false;sync()},{signal})
 sync()
 return {sync,destroy(){
   rest();life.abort();io.disconnect();ready.disconnect();context.revert()
   delete lamp.dataset.lamp;delete scene.dataset.exposure;lamp.style.removeProperty('mask-image')
 }}
}
