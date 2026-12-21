// Design source only; never imported by the site. Call graniteSurface() in a
// browser to recover the original 384 × 384 seeded RGB pixels for the grain.
// Export losslessly after a pixel comparison. The production renderer decodes
// public/art/granite-grain.webp rather than drawing 18,000 paths on entry.
const TAU=Math.PI*2
const canvas=(w)=>{const a=document.createElement('canvas');a.width=a.height=w;return a}
function generator(seed){return ()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)}
/** Mineral grains at three distinct scales; metre-relative UVs also cover the bevels. */
export function graniteSurface(){
 const a=canvas(384),ctx=a.getContext('2d'),rng=generator(753491),pixels=ctx.createImageData(384,384)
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
 return a
}
