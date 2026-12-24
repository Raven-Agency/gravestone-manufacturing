import Image from 'next/image'
import {content as referenceContent,identity as referenceIdentity,normalize,empty,labels,limits,navigation,illustrative,type Phase,type Question} from './data/content'
import {RequestProvider,Channels,MenuButton,QuestionButton,RequestButton} from './components/Request'
import {Miniatures,Variants} from './components/Variants'
import {Services} from './components/Services'
import {Layer} from './components/Layer'
import {Icon,Example,Note} from './components/Shared'
import type {ReactNode} from 'react'
import {Motion} from './motion/Motion'
import {Veil} from './components/Veil'

import type {RuntimeProfile} from './data/profile'
type Context={content:typeof referenceContent;identity:typeof referenceIdentity;profile?:RuntimeProfile}
function Monogram({ctx:{profile,identity},foot=false}:{ctx:Context;foot?:boolean}){
 if(profile)return <a className={'brand client-brand '+(profile.markKind==='wordmark'?'has-wordmark':'')} href="#top" aria-label={identity.name+', в начало'}>{profile.logo&&<Image unoptimized data-layer={foot?'colophon-seal':'brand-seal'} src={profile.logo} alt="" width="90" height="46"/>}<span>{identity.name}</span></a>
 return <a className="brand" href="#top" aria-label={identity.name+', в начало'}>
   <Layer id={foot?'colophon-seal':'brand-seal'} shape="seal" sizes={foot?'90px':'62px'} eager={!foot}/>
   <Layer id={foot?'colophon-logotype':'brand-logotype'} shape="wordmark" sizes="160px" alt={identity.name} eager={!foot}/>
 </a>
}
function Nav({footer=false}:{footer?:boolean}){
 return <nav aria-label={footer?'Нижняя навигация':'Основная навигация'}>
   {navigation.filter(link=>link.id!=='contacts').map(link=><a href={'#'+link.id} key={link.id}>{link.label}</a>)}
 </nav>
}
function Header({ctx}:{ctx:Context}){
 return <header id="masthead">
   <Monogram ctx={ctx}/>
   <Nav/>
   <div><a href="#contacts">{navigation[4].label}</a><MenuButton/></div>
 </header>
}
function Pedestal(){
 return <div className="sculpture" id="sculpture" aria-hidden="true">
   <div className="plinth-camera">
   <div className="dais" data-layer="ground">
    <i data-layer="cast"/><i data-layer="contact"/>
   </div>
   <Layer id="support" shape="baseplate" sizes="(max-width:760px) 44vw, 29vw" eager/>
   <div className="stele">
    <i data-layer="support-seam"/>
    <Layer id="stele" shape="hero" sizes="(max-width:760px) 33vw, (min-aspect-ratio: 16/10) 23vw, 27vw" critical/>
    <span className="raking-light" aria-hidden="true"><i><b/></i><i><b/></i></span>
    <div className="inlay">
     <i data-layer="inlay-bounce"/>
     <Layer id="inlay-contact" shape="leaf" sizes="(max-width:760px) 10vw, 7vw" eager/>
     <Layer id="bronze-inlay" shape="leaf" sizes="(max-width:760px) 10vw, 7vw" eager/>
    </div>
   </div>
   </div>
 </div>
}
function Hero({ctx:{content,identity,profile}}:{ctx:Context}){
 return <section id="hero" aria-labelledby="headline">
   <div className="stage">
     <div className="scene">
       <i className="chamber-light" aria-hidden="true"/>
       <p className="eyebrow">{identity.type}</p>
       <h1 id="headline">
        <span className="sr">{identity.title}</span>
        <Layer id="title-left" shape="titleLeft" sizes="(max-width:760px) 42vw, 37vw" eager/>
        <Layer id="title-axis" shape="titleAxis" sizes="(max-width:760px) 9vw, 8vw" eager/>
        <Layer id="title-right" shape="titleRight" sizes="(max-width:760px) 40vw, 35vw" eager/>
       </h1>
       <Pedestal/>
     </div>
     <div className="intro">
       <p className="lead">{identity.intro}</p>
       <p>{identity.description}</p>
       <a className="under" href="#variants">{labels.compare}<Icon name="arrow"/></a>
     </div>
     <div className="dispatch">
       <Miniatures models={content.models}/>
       <div className="action-line"><Channels/><RequestButton id="hero-request"/></div>
     </div>
   </div>
   <Note>{profile?.notes.hero||labels.disclosure}</Note>
 </section>
}

function Extension({label,children}:{label:string;children:ReactNode}){
 return <details className="extension"><summary>{label}<Icon name="down"/></summary>{children}</details>
}
function Phases({ctx:{content,profile},rows,from=1}:{ctx:Context;rows:Phase[];from?:number}){
 return <ol start={from} className="phases">
   {rows.map((entry,i)=><li key={entry.id} data-record={entry.id}>
    <span className="num" aria-hidden="true">{String(i+from).padStart(2,'0')}</span>
    <div><h3>{entry.label}</h3><p>{entry.body}</p><Example yes={entry.origin==='illustrative'&&(!!profile||content.phases.some(p=>p.origin==='verified'))}/></div>
   </li>)}
 </ol>
}
function Workshop({ctx}:{ctx:Context}){
 const {content,profile}=ctx
 const rows=content.phases
 return <section id="workshop" aria-labelledby="workshop-title" tabIndex={-1} className="chapter inset">
   <div className="lead-column">
    <p className="eyebrow">{profile?.workshopLabel||navigation[3].label}</p>
    <h2 id="workshop-title">{profile?.workshopTitle||"От эскиза до установки"}</h2>
    <RequestButton/>
   </div>
   <div className="shelf">
    <Phases ctx={ctx} rows={rows.slice(0,limits.phases)}/>
    {rows.length>limits.phases&&<Extension label="Все этапы"><Phases ctx={ctx} from={limits.phases+1} rows={rows.slice(limits.phases)}/></Extension>}
    <Note show={illustrative(rows)}>{profile?.notes.process}</Note>
   </div>
 </section>
}
function QuestionRow({ctx:{profile,content},q}:{ctx:Context;q:Question}){
 return <details className="question" data-record={q.id}>
   <summary><span>{q.label}<Example yes={q.origin==='illustrative'&&(!!profile||content.questions.some(r=>r.origin==='verified'))}/></span><Icon name="down"/></summary>
   <div><p>{q.answer}</p><QuestionButton id={q.id}/></div>
 </details>
}
function Faq({ctx}:{ctx:Context}){
 const {content,profile}=ctx
 const rows=content.questions,each=(q:Question)=><QuestionRow ctx={ctx} key={q.id} q={q}/>
 return <section id="faq" aria-labelledby="faq-title" tabIndex={-1} className="chapter inset">
   <div className="lead-column">
    <p className="eyebrow">{navigation[2].label}</p>
    <h2 id="faq-title">Что нужно знать заранее?</h2>
   </div>
   <div className="shelf">
    {rows.slice(0,limits.questions).map(each)}
    {rows.length>limits.questions&&<Extension label="Все вопросы">{rows.slice(limits.questions).map(each)}</Extension>}
    <Note show={illustrative(rows)}>{profile?.notes.process}</Note>
   </div>
 </section>
}
function ContactFacts({ctx:{content}}:{ctx:Context}){
 const all=content.contacts
 if(!all.length)return null
 const primary=all.filter((x,i)=>all.findIndex(y=>y.kind===x.kind)===i), overflow=all.filter(c=>!primary.includes(c))
 const line=(c:typeof all[number])=><p data-record={c.id} key={c.id}><span>{c.label}:</span> {c.value}</p>
 return <div className="contact-facts">{primary.map(line)}
   {overflow.length>0&&<Extension label="Все контакты">{overflow.map(line)}</Extension>}
 </div>
}
function Coda({ctx}:{ctx:Context}){
 const {identity,profile}=ctx
 return <div className="coda" id="closing-scene">
   <div className="fragment"><Layer id="coda-stone" shape="coda" sizes="(max-width:760px) 76vw, 60vw"/></div>
   <section id="contacts" tabIndex={-1} aria-labelledby="contacts-title">
     <span className="side-label" aria-hidden="true">{navigation[4].label}</span>
     <h2 id="contacts-title"><Layer id="lettering-finale" shape="finaltype" sizes="(max-width:760px) 85vw, (max-width:1080px) 44.1vw, 40vw" alt={identity.contactTitle}/></h2>
     <p className="pitch">{identity.pitch}</p>
     <ContactFacts ctx={ctx}/>
     {profile&&(profile.map||profile.site)&&<p className="client-links">{profile.map&&<a href={profile.map} rel="noreferrer" target="_blank">Карточка на карте</a>}{profile.site&&<a href={profile.site} rel="noreferrer" target="_blank">Сайт организации</a>}</p>}
     <details id="help"><summary><Icon name="info"/>{labels.help}</summary>
       <p>Выберите тему, отметьте нужные работы и добавьте свой вопрос. Проверьте текст и скопируйте его. Адрес получателя вы выбираете сами.</p>
     </details>
     <div className="action-line"><RequestButton className="pill light"/><a className="pill" href="#variants">{labels.seeModels}</a></div>
     <Note>{labels.draftNotice}</Note>
   </section>
   <footer id="colophon">
     <div><a className="pill" href="#top">В начало<Icon name="up" size={16}/></a><Channels/></div>
     <Nav footer/>
     <div><Monogram ctx={ctx} foot/><p>{identity.status}</p></div>
     <Note>{profile?.notes.hero}</Note>
   </footer>
 </div>
}

export function Template({profile}:{profile?:RuntimeProfile}){
 const content=profile?normalize({...empty,...profile.known}):referenceContent
 const identity=profile?{...referenceIdentity,...profile.identity}:referenceIdentity
 const ctx={content,identity,profile}
 return <RequestProvider key={profile?.key||"reference"} selected={{content,identity}}>
   {profile&&<style>{profile.theme}</style>}
   <Veil name={identity.name}/>
   <a className="skip" href="#hero-request">К запросу</a>
   <div className="world" data-client={profile?"yes":undefined} id="top" tabIndex={-1}>
     <div className="grid-lines" data-layer="guides" aria-hidden="true"><i/><i/><i/><i/><i/></div>
     <Header ctx={ctx}/>
     <main>
       <Hero ctx={ctx}/>
       <Variants models={content.models}/>
       <div id="process">
         <div id="sequence"><div id="vista" tabIndex={-1} role="group" aria-label="Состав работ, этапы и вопросы">
           <Services/>
           <Workshop ctx={ctx}/>
           <Faq ctx={ctx}/>
         </div></div>
       </div>
     </main>
     <Coda ctx={ctx}/>
   </div>
   <Motion/>
 </RequestProvider>
}
