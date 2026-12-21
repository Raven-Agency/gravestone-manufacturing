import test from 'node:test'
import assert from 'node:assert/strict'
import {fine,layout,precise} from '../app/motion/geometry.ts'

test('A trusted active mouse can take over a touch-capable desktop; touch and narrow layouts return to flow',()=>{
 const originalMedia=Object.getOwnPropertyDescriptor(globalThis,'matchMedia')
 const originalDocument=Object.getOwnPropertyDescriptor(globalThis,'document')
 const state:{input?:string}={}
 let wide=true,primaryFine=false
 try{
  Object.defineProperty(globalThis,'matchMedia',{configurable:true,value:(q:string)=>({matches:q===layout?wide:q===precise?wide&&primaryFine:q==='(any-pointer:coarse)'})})
  Object.defineProperty(globalThis,'document',{configurable:true,value:{documentElement:{dataset:state}}})
  assert.equal(fine(),false)
  state.input='mouse';assert.equal(fine(),true)
  state.input='touch';primaryFine=true;assert.equal(fine(),false)
  wide=false;state.input='mouse';assert.equal(fine(),false)
 }finally{
  if(originalMedia)Object.defineProperty(globalThis,'matchMedia',originalMedia);else Reflect.deleteProperty(globalThis,'matchMedia')
  if(originalDocument)Object.defineProperty(globalThis,'document',originalDocument);else Reflect.deleteProperty(globalThis,'document')
 }
})
