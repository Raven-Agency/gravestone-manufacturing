import {notFound} from 'next/navigation'
import type {Metadata} from 'next'
import {profiles} from '../../data/registry'
import {Template} from '../../Template'
type Input={params:Promise<{clientKey:string}>}
export const dynamicParams=false
export function generateStaticParams(){return [...profiles.keys()].map(clientKey=>({clientKey}))}
const encodedKeys=new Map([...profiles].map(([key,profile])=>[encodeURIComponent(key),profile]))
async function resolve(input:Input){const {clientKey}=await input.params;const p=profiles.get(clientKey)??encodedKeys.get(clientKey);if(!p){console.warn("Unknown client route key",JSON.stringify(clientKey));notFound();}return p}
export async function generateMetadata(input:Input):Promise<Metadata>{const p=await resolve(input);return {title:p.identity.name+' | Памятники',description:p.identity.intro,robots:{index:false,follow:false},openGraph:{title:p.identity.name+' | Памятники',description:p.identity.intro}}}
export default async function Client(input:Input){const p=await resolve(input);return <Template profile={p}/>}
