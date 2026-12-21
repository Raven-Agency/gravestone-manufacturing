import * as T from 'three'
import {SVGRenderer} from 'three/examples/jsm/renderers/SVGRenderer.js'
import {hasStand,type Composition} from '../data/configuration'

export type Preview={fallback:boolean;configure:(c:Composition)=>void;turn:(dx:number,dy:number)=>void;reset:()=>void;dispose:()=>void}
const TAU=Math.PI*2
const canvas=(w:number,h=w)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
function generator(seed:number){return ()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)}
/** Mineral grains at three distinct scales; metre-relative UVs also cover the bevels. */
function granite(){
 const a=canvas(384),ctx=a.getContext('2d')!,rng=generator(753491),pixels=ctx.createImageData(384,384)
 for(let y=0;y<384;y++)for(let x=0;x<384;x++){
   const k=(y*384+x)*4,v=33+13*rng()+4*Math.cos(x*TAU/96+1.6*Math.sin(y*TAU/192))+5*Math.sin((x+y)*TAU/128)
   pixels.data[k]=v*.94;pixels.data[k+1]=v;pixels.data[k+2]=v*1.04;pixels.data[k+3]=255
 }
 ctx.putImageData(pixels,0,0)
 const colors=['#71777b','#4d5256','#0e1013','#9e9d96','#2c3032','#b1afa9','#41444a']
 for(let i=0;i<18000;i++){
   const x=rng()*384,y=rng()*384,w=.38+Math.pow(rng(),3)*2.65,h=.3+rng()*1.24
   ctx.globalAlpha=.16+rng()*.59;ctx.fillStyle=colors[Math.floor(rng()*colors.length)]
   ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.4,y-h);ctx.lineTo(x+w,y-h*.25);ctx.lineTo(x+.3*w,y+h);ctx.fill()
 }
 const tex=new T.CanvasTexture(a);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
function reflection(){
 const a=canvas(512,256),g=a.getContext('2d')!
 const sky=g.createLinearGradient(0,0,0,256)
 for(const [at,color] of [[0,'#a3acb9'],[.25,'#808b99'],[.46,'#475060'],[.60,'#19212b'],[1,'#0e1114']] as const)sky.addColorStop(at,color)
 g.fillStyle=sky;g.fillRect(0,0,512,256)
 for(const [x,y,w,h,tint]of [[26,29,100,63,'#e1e4e6'],[116,40,12,46,'#c9d2dc'],[298,54,76,45,'#f1e5d5'],[440,19,36,65,'#d9e3ed']] as const){
   g.fillStyle=tint;g.fillRect(x,y,w,h)
 }
 const tex=new T.CanvasTexture(a);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;return tex
}
function projectUVs(g:T.BufferGeometry){
 const pos=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i))
   const u=nx>nz&&nx>ny?z:x, v=ny>nx&&ny>nz?z:y
   uv.setXY(i,u*1.6,v*1.6)
 }
}
function rounded(w:number,h:number,r:number){
 const s=new T.Shape(),x=-w/2,y=0;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s
}
const strokes:Record<string,number[][][]>={П:[[[0,0],[0,1],[.66,1],[.66,0]]],А:[[[0,0],[.34,1],[.70,0]],[[.14,.42],[.55,.42]]],М:[[[0,0],[0,1],[.36,.40],[.72,1],[.72,0]]],Я:[[[.66,0],[.66,1],[.14,1],[0,.86],[0,.68],[.14,.54],[.66,.54]],[[.40,.54],[0,0]]],Т:[[[0,1],[.76,1]],[[.38,1],[.38,0]]],Ь:[[[0,1],[0,0],[.48,0],[.68,.13],[.68,.40],[.49,.53],[0,.53]]]}
export function mount(host:HTMLElement,initial:Composition):Preview{
 let gpu:T.WebGLRenderer|null=null
 const probe=canvas(1)
 const gl=probe.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(gl)try{gpu=new T.WebGLRenderer({canvas:probe,context:gl,alpha:true,antialias:true});gpu.setClearColor(0,0);gpu.setPixelRatio(Math.min(window.devicePixelRatio||1,2));gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.PCFSoftShadowMap;gpu.toneMapping=T.ACESFilmicToneMapping;gpu.toneMappingExposure=1.28}catch{gpu=null}
 const vector=gpu?null:new SVGRenderer()
 if(vector){vector.setQuality('high');vector.setPrecision(2);vector.setClearColor(new T.Color('#1d2b3a'),0)}
 const renderer=gpu??vector!,surface=renderer.domElement
 surface.setAttribute('aria-hidden','true');host.appendChild(surface)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.05,30)
 const group=new T.Group();scene.add(group)
 const map=gpu?granite():null,env=gpu?reflection():null
 scene.environment=env
 const stone=gpu?new T.MeshStandardMaterial({color:0xe4e4e4,map,roughness:.27,metalness:.065,bumpMap:map,bumpScale:.0018,envMapIntensity:1.13})
    :new T.MeshLambertMaterial({color:0x474e57})
 const edge=gpu?new T.MeshStandardMaterial({color:0xb8babe,map,roughness:.31,metalness:.055,envMapIntensity:1.1})
    :new T.MeshLambertMaterial({color:0x343b44})
 const earth=new T.MeshLambertMaterial({color:0x37332a}),letter=new T.MeshBasicMaterial({color:0xc2bbb0}),etched=new T.MeshBasicMaterial({color:0x948b78}),cameo=new T.MeshLambertMaterial({color:0x46484a})
 const hemi=new T.HemisphereLight(0xe4efff,0x67625c,1.35);scene.add(hemi)
 const key=new T.DirectionalLight(0xfff1de,3.0);key.position.set(-3.1,5.3,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.012;key.shadow.bias=-.0002;key.shadow.camera.left=-3.3;key.shadow.camera.right=3.3;key.shadow.camera.top=3.3;key.shadow.camera.bottom=-3.3;scene.add(key)
 const rim=new T.DirectionalLight(0xbdcee4,2);rim.position.set(3.2,3.5,-2.8);scene.add(rim)
 const floorMat=gpu?new T.ShadowMaterial({opacity:.32}):new T.MeshBasicMaterial({color:0x101924,transparent:true,opacity:.65})
 const floor=new T.Mesh(gpu?new T.PlaneGeometry(30,30):new T.CircleGeometry(1,54),floorMat)
 floor.rotation.x=-Math.PI/2;floor.position.y=-.018;floor.receiveShadow=true;scene.add(floor)
 function mesh(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0){
   const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=m===stone||m===edge;o.receiveShadow=o.castShadow;group.add(o);return o
 }
 function slab(shape:T.Shape,d:number,x:number,y:number,z:number,mat:T.Material,bevel=.018){
   const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bevel>0,bevelSegments:2,steps:1,bevelSize:bevel,bevelThickness:bevel,curveSegments:18})
   projectUVs(g);return mesh(g,mat,x,y,z-d/2)
 }
 function block(w:number,h:number,d:number,x:number,y:number,z:number,mat:T.Material,bevel=.014){
   return slab(rounded(w,h,Math.min(.025,h*.19)),d,x,y,z,mat,bevel)
 }
 function strip(x1:number,y1:number,x2:number,y2:number,z:number,thick:number,mat:T.Material){
   const l=Math.hypot(x2-x1,y2-y1),g=new T.PlaneGeometry(l,thick),m=mesh(g,mat,(x1+x2)/2,(y1+y2)/2,z)
   m.rotation.z=Math.atan2(y2-y1,x2-x1)
 }
 function inscription(x:number,y:number,z:number,scale:number){
   const word='ПАМЯТЬ',step=scale*.99,start=x-(step*(word.length-1)+scale*.7)/2
   for(let i=0;i<word.length;i++)for(const path of strokes[word[i]])for(let j=1;j<path.length;j++){
     const [a,b]=path[j-1],[c,d]=path[j]
     strip(start+i*step+a*scale,y+b*scale,start+i*step+c*scale,y+d*scale,z,scale*.066,letter)
   }
   strip(x-scale*1.6,y-.063,x+scale*1.6,y-.063,z,.009,etched)
 }
 function portrait(x:number,y:number,z:number,r:number){
   const shape=new T.CircleGeometry(1,52),m=mesh(shape,cameo,x,y,z)
   m.scale.set(r,r*1.28,1)
   const band=mesh(new T.RingGeometry(.965,1,52),letter,x,y,z+.003);band.scale.set(r,r*1.28,1)
   // Neutral landscape glyph marks placement, not a fictional or real portrait.
   const peaks=[[-.62,-.3],[-.2,.12],[.08,-.14],[.33,.1],[.62,-.23]]
   for(let i=1;i<peaks.length;i++)strip(x+peaks[i-1][0]*r,y+peaks[i-1][1]*r,x+peaks[i][0]*r,y+peaks[i][1]*r,z+.006,.009,letter)
   const dot=mesh(new T.RingGeometry(.025,.034,20),letter,x+.17*r,y+.36*r,z+.006);dot.scale.setScalar(r/.2)
 }
 const target=new T.Vector3(),bounds=new T.Vector3()
 let yaw=.43,pitch=.20,distance=4
 function draw(){
   if(host.clientWidth<=0||host.clientHeight<=0)return
   const c=Math.cos(pitch);camera.position.set(target.x+Math.sin(yaw)*c*distance,target.y+Math.sin(pitch)*distance,target.z+Math.cos(yaw)*c*distance)
   camera.lookAt(target);camera.updateMatrixWorld();renderer.render(scene,camera)
 }
 function fit(){
   const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight)
   renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()
   const span=Math.hypot(bounds.x,bounds.z)*.92
   distance=Math.max((bounds.y+Math.hypot(bounds.z,bounds.x)*.18)*.61,span*.60/camera.aspect)/Math.tan(T.MathUtils.degToRad(camera.fov/2))+.4
   draw()
 }
 function clear(){group.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});group.clear()}
 function configure(c:Composition){
   clear()
   const complex=c.form==='complex',pair=c.form==='double',stand=hasStand(c)
   const w=pair?2.16:complex?1.27:1.16,h=pair?1.43:complex?1.83:2.07,back=complex?-.74:0
   let y=complex?.10:0
   if(complex){
     block(1.95,.069,2.38,0,.03,.13,edge,.017)
     block(1.61,.045,1.29,0,.1,.60,earth,.007)
     for(const side of [-1,1])block(.13,.135,1.54,side*.80,.101,.48,stone,.013)
     block(1.73,.135,.13,0,.101,1.21,stone)
   }
   if(stand){
     block(w+.34,.073,.58,0,y+.016,back,edge,.015)
     block(w+.23,.155,.48,0,y+.095,back,stone,.016)
     y+=.274
   }else y+=.014
   const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0)
   if(pair){
     s.lineTo(w/2,h*.85);s.bezierCurveTo(w*.37,h*.88,w*.26,h*1.045,0,h*.99);s.bezierCurveTo(-w*.26,h*1.045,-w*.37,h*.88,-w/2,h*.85)
   }else{
     s.lineTo(w/2,h*.88);s.bezierCurveTo(w*.39,h*.98,w*.24,h*1.016,w*.09,h);s.bezierCurveTo(-w*.18,h*.98,-w*.32,h*.89,-w/2,h*.91)
   }
   s.lineTo(-w/2,0);s.closePath()
   slab(s,.172,0,y,back,stone,.021)
   const z=back+.1085
   for(const x of (pair?[-w*.238,w*.238]:[0])){
     if(c.portrait)portrait(x,y+h*.68,z+.0008,pair?.138:.161)
     if(c.inscription)inscription(x,y+h*(c.portrait?.43:.52),z+.001,pair?.103:.124)
   }
   if(pair&&(c.inscription||c.portrait))strip(0,y+h*.30,0,y+h*.77,z+.001,.007,etched)
   const box=new T.Box3().setFromObject(group)
   box.getCenter(target);box.getSize(bounds);target.y*=.95
   if(!gpu){floor.scale.set(bounds.x*.76,Math.max(bounds.z*.71,.67),1);floor.position.z=target.z}
   fit()
 }
 const turn=(dx:number,dy:number)=>{yaw+=dx;pitch=T.MathUtils.clamp(pitch+dy,.035,.97);draw()}
 let active=-1,lastX=0,lastY=0,startX=0,startY=0,locked=false
 const events=new AbortController(),{signal}=events
 host.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   active=e.pointerId;startX=lastX=e.clientX;startY=lastY=e.clientY;locked=e.pointerType==='mouse'
   if(locked)host.setPointerCapture(active)
 },{signal})
 host.addEventListener('pointermove',e=>{
   if(e.pointerId!==active)return
   if(!locked){
     const x=Math.abs(e.clientX-startX),y=Math.abs(e.clientY-startY)
     if(Math.max(x,y)<5)return
     if(y>x){active=-1;return}
     locked=true;host.setPointerCapture(active)
   }
   turn((lastX-e.clientX)*.013,(e.clientY-lastY)*.008);lastX=e.clientX;lastY=e.clientY
 },{signal})
 for(const name of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(name,()=>{active=-1;locked=false},{signal})
 const reset=()=>{yaw=.43;pitch=.20;draw()}
 configure(initial)
 const ro=new ResizeObserver(()=>fit());ro.observe(host)
 return {fallback:!gpu,turn,reset,configure,dispose(){
   ro.disconnect();events.abort();clear();floor.geometry.dispose()
   for(const m of [stone,edge,earth,letter,etched,cameo,floorMat])m.dispose()
   key.shadow.dispose();map?.dispose();env?.dispose();gpu?.dispose();surface.remove()
 }}
}
