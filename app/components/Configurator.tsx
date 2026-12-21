'use client'
import {useEffect,useRef,useState} from 'react'
import {basic,formats,hasStand,type Composition,type Format} from '../data/configuration'
import {setModel} from '../data/request'
import {useOrder} from './Request'
import {Icon} from './Shared'
import type {Preview} from './stonePreview'
const formKeys=Object.keys(formats) as Format[]

function Builder(){
 const [choice,choose]=useState<Composition>(basic)
 const [state,setState]=useState<'wait'|'ready'|'flat'|'failed'>('wait')
 const host=useRef<HTMLDivElement>(null),preview=useRef<Preview|null>(null),current=useRef(choice)
 const {draft,open}=useOrder()
 useEffect(()=>{
   current.current=choice
   preview.current?.configure(choice)
 },[choice])
 useEffect(()=>{
   const node=host.current
   if(!node)return
   let closed=false
   const observer=new IntersectionObserver(events=>{
     if(!events.some(r=>r.isIntersecting))return
     observer.disconnect()
     import('./stonePreview').then(({mount})=>{
       if(closed)return
       const engine=mount(node,current.current)
       preview.current=engine;setState(engine.fallback?'flat':'ready')
     }).catch(()=>{if(!closed)setState('failed')})
   },{rootMargin:'350px'})
   observer.observe(node)
   return ()=>{closed=true;observer.disconnect();preview.current?.dispose();preview.current=null}
 },[])
 const ready=state==='ready'||state==='flat'
 function update(patch:Partial<Composition>){choose(c=>({...c,...patch}))}
 return <div className="configurator">
  <header className="config-heading"><p className="eyebrow">Конструктор памятника</p><h3>Соберите свой вариант</h3></header>
  <div className="config-grid">
   <div className="config-view">
    <div className="view-frame" ref={host} role="group" aria-label="Трёхмерная модель памятника. Клавиши со стрелками поворачивают модель." tabIndex={0}
      onKeyDown={e=>{const turns:Record<string,[number,number]>={ArrowLeft:[-.29,0],ArrowRight:[.29,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}
        if(e.key in turns&&ready){e.preventDefault();preview.current?.turn(...turns[e.key])}}}>
      {!ready&&<span className="view-status">{state==='failed'?'Предпросмотр недоступен. Выбрать комплект можно в настройках.':'Подготавливаем модель…'}</span>}
    </div>
    <div className="view-toolbar"><span>{state==='flat'?'Упрощённое 3D':'Обзор 360°'}</span>
     <div><button type="button" className="ring" disabled={!ready} aria-label="Повернуть модель влево" onClick={()=>preview.current?.turn(-.38,0)}><Icon name="left"/></button>
     <button type="button" className="textbtn" disabled={!ready} onClick={()=>preview.current?.reset()}>Исходный вид</button>
     <button type="button" className="ring" disabled={!ready} aria-label="Повернуть модель вправо" onClick={()=>preview.current?.turn(.38,0)}><Icon name="right"/></button></div>
    </div>
   </div>
   <div className="config-controls">
    <fieldset><legend>Вид памятника</legend><div className="format-options">{formKeys.map(f=><label key={f}><input type="radio" name="config-form" value={f} checked={choice.form===f} onChange={()=>update({form:f})}/><span>{formats[f].label}</span></label>)}</div></fieldset>
    <p className="config-composition" aria-live="polite">{formats[choice.form].description}</p>
    <fieldset><legend>Комплектация</legend><label className="config-option"><input type="checkbox" checked={hasStand(choice)} disabled={choice.form==='complex'} onChange={e=>update({stand:e.target.checked})}/><span>{choice.form==='complex'?'Тумба входит в комплекс':'Добавить тумбу'}</span></label></fieldset>
    <fieldset><legend>Оформление стелы</legend><label className="config-option"><input type="checkbox" checked={choice.inscription} onChange={e=>update({inscription:e.target.checked})}/><span>Надпись</span></label>
     <label className="config-option"><input type="checkbox" checked={choice.portrait} onChange={e=>update({portrait:e.target.checked})}/><span>Место для фото</span></label>
    </fieldset>
    <button className="pill light" aria-haspopup="dialog" onClick={()=>open({...setModel(draft,formats[choice.form].id),config:{...choice,stand:hasStand(choice)}})}>Добавить в запрос<Icon name="arrow"/></button>
    <p className="notice">Это эскиз. Размеры, камень и основание согласуются с мастерской.</p>
   </div>
  </div>
 </div>
}
export function Configurator(){const {revision}=useOrder();return <Builder key={revision}/>}
