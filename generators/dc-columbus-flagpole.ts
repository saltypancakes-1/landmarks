/** Columbus Plaza American flagpoles: NPS cultural landscape report states
 * 112ft (34.14m). OSM nodes 5191830693–95 locate the three independent poles.
 * User-supplied Commons photos show dark ornamental bases, ivory shafts,
 * globe/eagle finials and American flags. Reference credits in catalog.
 * Base profile and flag size 3.8 x 2m are photo estimates; wind pose is
 * illustrative and flags are at full staff, not the temporary half-staff pose.
 */
import {Part,type V3} from './mesh'
import {PALETTE,finish} from './palette'
import {lathe,save} from './chi-merchandise-mart'
import {ellipsoid} from './union-sculpture'
const base=new Part(),pole=new Part(),red=new Part(),white=new Part(),blue=new Part()
lathe(base,0,0,[[0,0],[.85,0],[.85,.2],[.62,.35],[.6,1.9],[.45,2.1],[.55,2.3],[.4,2.6],[.26,2.8]],20)
lathe(pole,0,0,[[.26,2.6],[.13,32.7]],16)
lathe(base,0,0,[[.2,32.7],[.26,32.85],[.12,33.05]],16)
ellipsoid(base,[0,0,33.2],[.23,.23,.23],12,8)
ellipsoid(base,[0,0,33.65],[.14,.13,.3],10,6)
// Raised wings of the eagle finial, visible as a V against the sky.
for(const side of [-1,1]){
 const a:V3=[0,0,33.65],b:V3=[side*.72,0,34.14],c:V3=[side*.52,0,33.72],d:V3=[side*.13,0,33.5]
 base.quad(a,b,c,d);base.quad(d,c,b,a)
}
const point=(u:number,v:number):V3=>[.17+u*3.8,.24*Math.sin(u*8)+u*.25,32.4-v*2-u*.3]
for(let row=0;row<13;row++)for(let col=0;col<16;col++){
 const canton=row<7&&col<7,p=canton?blue:row%2?white:red
 const a=point(col/16,row/13),b=point((col+1)/16,row/13),c=point((col+1)/16,(row+1)/13),d=point(col/16,(row+1)/13)
 p.quad(a,b,c,d);p.quad(d,c,b,a)
}
// Fifty small stars, on both sides, kept in the same white material.
for(let row=0;row<9;row++)for(let col=0;col<(row%2?5:6);col++){
 const u=(col+(row%2?1:.5))/6*7/16,v=(row+.5)/9*7/13,c=point(u,v)
 for(const sign of [-1,1])for(let i=0;i<10;i++){
  const a=i*Math.PI/5+Math.PI/2,b=(i+1)*Math.PI/5+Math.PI/2,r=i%2?.022:.05,R=(i+1)%2?.022:.05
  white.tri([c[0],c[1]+sign*.012,c[2]],[c[0]+r*Math.cos(a),c[1]+sign*.012,c[2]+r*Math.sin(a)],[c[0]+R*Math.cos(b),c[1]+sign*.012,c[2]+R*Math.sin(b)],undefined,undefined,undefined,[[0,sign,0],[0,sign,0],[0,sign,0]])
 }
}
await save('dc-columbus-flagpole','Columbus Plaza American Flagpole',[38.8967223,-77.0064768],15.8,[{part:base,material:finish('bronze',0x535852)},{part:pole,material:PALETTE.trim},{part:red,material:finish('flag-red',0xb85b59)},{part:white,material:PALETTE.stone},{part:blue,material:finish('flag-blue',0x566981)}])
