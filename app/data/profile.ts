import type {Collection,identity} from './content'
export type RuntimeProfile={key:string;identity:Partial<typeof identity>&{name:string};known:Partial<Collection>;logo?:string;markKind?:string;map?:string;site?:string;theme:string;workshopTitle:string;workshopLabel:string;notes:Record<string,string>}
