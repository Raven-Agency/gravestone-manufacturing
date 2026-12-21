export type Format='single'|'double'|'complex'
export type Composition={form:Format;stand:boolean;inscription:boolean;portrait:boolean}
export const basic:Composition={form:'single',stand:true,inscription:true,portrait:false}
export const formats:Record<Format,{id:string;label:string;description:string}>={
 single:{id:'solo',label:'Одиночный',description:'Вертикальная стела с одним полем оформления.'},
 double:{id:'pair',label:'Двойной',description:'Широкая стела с двумя полями оформления.'},
 complex:{id:'ensemble',label:'Комплекс',description:'Стела на тумбе, цветник и гранитное обрамление участка.'}
}
export const hasStand=(c:Composition)=>c.form==='complex'||c.stand
export function configurationLines(c:Composition){
 const fields=c.form==='double'?2:1
 return [
  'Состав: '+(c.form==='complex'?'стела, тумба, цветник и обрамление участка':(fields===2?'широкая стела':'вертикальная стела')+(hasStand(c)?' с тумбой':' без новой тумбы (основание уточнить)'))+'.',
  'Оформление: '+([c.inscription?(fields===2?'две надписи':'одна надпись'):'',c.portrait?(fields===2?'два места для фото':'место для фото'):''].filter(Boolean).join(', ')||'без надписи и фото')+'.'
 ]
}
