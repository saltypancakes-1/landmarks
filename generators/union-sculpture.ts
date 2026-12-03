/** Original sculptural abstractions from the user-supplied Commons reference
 * photographs (see dc-union-station.ts). Dimensions below are photo estimates.
 * Broad robes, bent arms and downturned eagle wings; no photographic textures. */
import { Part, type V3 } from './mesh'
import { lathe } from './chi-merchandise-mart'
export function ellipsoid(p:Part,c:V3,r:V3,n=8,m=6) {
 const point=(a:number,b:number):V3=>[c[0]+r[0]*Math.cos(a)*Math.sin(b),c[1]+r[1]*Math.sin(a)*Math.sin(b),c[2]+r[2]*Math.cos(b)]
 const normal=(v:V3):V3=>{const q=v.map((x,i)=>(x-c[i])/(r[i]*r[i])) as V3;const l=Math.hypot(...q);return q.map(x=>x/l) as V3}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=point(i*2*Math.PI/n,j*Math.PI/m),b=point((i+1)*2*Math.PI/n,j*Math.PI/m),d=point(i*2*Math.PI/n,(j+1)*Math.PI/m),e=point((i+1)*2*Math.PI/n,(j+1)*Math.PI/m)
  if(j>0)p.tri(a,b,e,undefined,undefined,undefined,[normal(a),normal(b),normal(e)])
  if(j<m-1)p.tri(a,e,d,undefined,undefined,undefined,[normal(a),normal(e),normal(d)])
 }
}
export function figure(p:Part,x:number,y:number,z:number,h:number,kind:number,detail:boolean){
 const s=h/5, n=detail?16:6
 const rings=[[.66,0],[.62,.25],[.47,2],[.58,3.3],[.64,3.65],[.28,4]].map(([r,v])=>Array.from({length:n},(_,i):V3=>{const a=i*2*Math.PI/n,fold=detail?1+.13*Math.cos(a*8+v*.5):1;return[x+s*r*Math.cos(a)*fold,y+s*r*.65*Math.sin(a)*fold,z+s*v]}))
 p.loft(rings)
 ellipsoid(p,[x,y,z+4.4*s],[.32*s,.29*s,.45*s],detail?10:4,detail?6:4)
 // Bent elbows and hands change pose between the six allegories.
 for(const side of [-1,1]){
  ellipsoid(p,[x+side*.59*s,y-.12*s,z+3.45*s],[.24*s,.3*s,.48*s],detail?6:4,4)
  ellipsoid(p,[x+side*.3*s,y-.43*s,z+(3.5+(kind%3)*.1)*s],[.44*s,.2*s,.2*s],detail?6:4,4)
 }
 if(detail){
  ellipsoid(p,[x,y+.07*s,z+4.55*s],[.36*s,.3*s,.36*s],8,5)
  // Torch / rods / branch / scroll / sheaf / measuring roll, abstracted.
  const ax=x+(kind%2?-.25:.28)*s
  lathe(p,ax,y-.55*s,[[.09*s,z+2.9*s],[.09*s,z+4.1*s],[0,z+4.15*s]],6)
  if([0,2,4].includes(kind))for(let k=-1;k<=1;k++)ellipsoid(p,[ax+k*.15*s,y-.55*s,z+(4.1+Math.abs(k)*.1)*s],[.12*s,.13*s,.28*s],6,4)
 }
}
export function eagle(p:Part,x:number,y:number,z:number,h:number,detail:boolean){
 const s=h/3, n=detail?10:4
 ellipsoid(p,[x,y,z+.45*s],[.65*s,.52*s,.45*s],n,4)
 ellipsoid(p,[x,y,z+1.35*s],[.48*s,.35*s,.78*s],n,5)
 ellipsoid(p,[x,y-.05*s,z+2.22*s],[.25*s,.23*s,.49*s],n,5)
 ellipsoid(p,[x-.15*s,y-.2*s,z+2.55*s],[.3*s,.21*s,.26*s],n,5)
 ellipsoid(p,[x-.38*s,y-.23*s,z+2.47*s],[.25*s,.15*s,.12*s],6,4)
 for(const side of [-1,1]){
  ellipsoid(p,[x+side*.57*s,y+.04*s,z+1.38*s],[.32*s,.25*s,.95*s],n,5)
  if(detail)for(let k=0;k<4;k++)ellipsoid(p,[x+side*(.4+k*.13)*s,y-.14*s,z+(1.15-k*.13)*s],[.09*s,.11*s,.65*s],6,4)
 }
}
