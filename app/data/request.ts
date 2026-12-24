import {configurationLines,formats,type Composition} from './configuration.ts'
import {content,labels,subjects,illustrative} from './content.ts'
export type Draft={
  subject:keyof typeof subjects;model:string; services:string[];note:string
  price:boolean; question:string; config?:Composition
}
export const initial=():Draft=>({subject:'unsure',model:'',services:[],note:'',price:false,question:''})
export function setModel(d:Draft,id:string,collection=content):Draft{
  const selected=collection.models.find(m=>m.id===id)
  const next={...d,model:selected?.id||'',subject:selected?'new' as const:d.subject}
  if(next.config&&formats[next.config.form].id!==next.model)delete next.config
  return next
}
export function changeSubject(d:Draft,subject:Draft['subject']):Draft{
  const reset=subject==='existing'||subject==='unsure'
  return {...d,...(reset?{config:undefined}:{}),subject,model:reset?'':d.model,
    services:subject==='existing'?d.services.filter(id=>!['carving','sets'].includes(id)):d.services}
}
export function service(d:Draft,id:string,include=true):Draft{
  const services=include?[...new Set([...d.services,id])]:d.services.filter(v=>v!==id)
  const updated={...d,services}
  if(include&&['carving','sets'].includes(id)&&d.subject==='existing') updated.subject='new'
  return updated
}
export function message(d:Draft,collection=content):string{
  const model=collection.models.find(m=>m.id===d.model)
  const services=collection.services.filter(s=>d.services.includes(s.id))
  const faq=collection.questions.find(q=>q.id===d.question)
  const demo=!!d.config||illustrative([...services,...(model?[model]:[]),...(faq?[faq]:[])])
  return [
    'Здравствуйте!',
    d.subject==='new'?'Хочу обсудить новый памятник.':d.subject==='existing'?'Нужны работы на существующем месте.':'Помогите, пожалуйста, определить состав работ.',
    model?'Вариант для обсуждения: '+model.label.toLowerCase()+'.':'',
    ...(d.config?configurationLines(d.config):[]),
    services.length?'Работы: '+services.map(s=>s.label.toLowerCase()).join(', ')+'.':'',
    d.price?labels.pricingText:'',
    faq?.label, d.note.trim(),
    demo?'Варианты взяты из демонстрационного примера. Наличие и условия нужно уточнить.':'',
  ].filter(Boolean).join('\n')
}

