import {notFound, permanentRedirect} from 'next/navigation'
import type {Metadata} from 'next'
import {clientRoutes, matchClientRoute} from '../../data/registry'
import {Template} from '../../Template'

type Input={params:Promise<{clientKey:string}>}
export const dynamicParams=false
export function generateStaticParams(){return clientRoutes.map(clientKey=>({clientKey}))}
async function resolve(input:Input){
  const route=matchClientRoute((await input.params).clientKey)
  if(!route) notFound()
  if(route.redirect) permanentRedirect('/clients/'+route.canonicalKey)
  return route
}
export async function generateMetadata(input:Input):Promise<Metadata>{
  const {profile:p}=await resolve(input)
  return {title:p.identity.name+' | Памятники',description:p.identity.intro,robots:{index:false,follow:false},openGraph:{title:p.identity.name+' | Памятники',description:p.identity.intro}}
}
export default async function Client(input:Input){
  const {profile,canonicalKey}=await resolve(input)
  // Origin-relative on purpose: previews and the final installation can use different hosts.
  return <><link rel="canonical" href={'/clients/'+canonicalKey}/><Template profile={profile}/></>
}
