import {content,illustrative,labels,limits} from '../data/content'
import {Example,Note} from './Shared'
import {Layer} from './Layer'
import {Configurator} from './Configurator'

type Props={models?:typeof content.models}
const viewSizes=(mini:boolean,form:string)=>mini?'(max-width:760px) 55px, 6vw'
 :form==='double'?'(max-width:760px) 26vw, (max-width:1920px) 16vw, 307px':'(max-width:760px) 26vw, 14vw'
function Models({mini=false,models=content.models}:{mini?:boolean}&Props){
 return <div className={mini?'modelset mini':'modelset wide'} data-surface={mini?'miniatures':'gallery'}>
    {mini&&<div className="model-head"><h2>Варианты</h2></div>}
    <div className="samples">
     {!mini&&<svg data-layer="arc" aria-hidden="true" viewBox="0 0 1000 130" preserveAspectRatio="none">
      <path d="M-10 5Q102 80 232 95 M323 108Q365 115 429 118 M571 118Q602 116 627 112 M804 90Q916 64 1010 6" fill="none" stroke="currentColor" strokeWidth="2"/>
     </svg>}
     {(mini?models.slice(0,limits.models):models).map(m=><figure key={m.id} data-model={m.id}>
        <span className="mini-mount" data-form={m.form}>
        <Layer id={(mini?'mini-':'model-')+m.id} shape={m.form} sizes={viewSizes(mini,m.form)} eager={mini} alt={m.description}/>
        <Layer id={(mini?'mini-base-':'model-base-')+m.id} shape={m.form==='complex'?'bed':'baseplate'} sizes={mini?'(max-width:760px) 57px, 6vw':'(max-width:760px) 26vw, 14vw'} eager={mini}/>
        </span>
        <figcaption className="caption">{m.label}</figcaption>
        {(!mini||models.some(r=>r.origin==='verified'))&&<Example yes={m.origin==='illustrative'}/>}
       </figure>)}
    </div>
   </div>
}
export function Miniatures({models}:Props={}){return <Models mini models={models}/>}
export function Variants({models=content.models}:Props={}){
 return <section id="variants" tabIndex={-1} aria-labelledby="gallery-title" className="variants">
   <h2 className="side-label" id="gallery-title">Варианты памятников</h2>
   <Models models={models}/>
   <Note show={illustrative(models)}>{labels.gallery}</Note>
   <Configurator/>
 </section>
}
