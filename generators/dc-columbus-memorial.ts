/** Columbus Memorial Fountain: OSM relation 12445569 / way 917185267
 * supplies basin perimeter. Published shaft height 45ft (~13.7m), Columbus
 * 15ft (~4.57m): NRHP 80004523. User-supplied Commons front/rear views show
 * shaft, globe and four eagles, seated allegories, lions and ship prow.
 * Secondary figures and mouldings are photo-scaled abstractions, not scans.
 * https://npgallery.nps.gov/NRHP/GetAsset/NRHP/80004523_text
 * No water, paving, vegetation, temporary fence or photographic textures.
 */
import {Part} from './mesh'
import {PALETTE} from './palette'
import {block,rect,lathe,save,type XY} from './chi-merchandise-mart'
import {ellipsoid,eagle,figure} from './union-sculpture'
const p=new Part(),trim=new Part()
const box=(x:number,y:number,X:number,Y:number,z:number,Z:number)=>block(p,trim,rect(x,y,X,Y),z,Z,.08)
const rim:XY[]=[[-9.853, 1.377], [-9.895, 0.636], [-10.168, -4.127], [-9.182, -4.206], [-8.653, -6.81], [-7.725, -8.815], [-5.928, -10.933], [-3.823, -12.327], [-1.271, -13.04], [1.546, -13.006], [4.034, -12.221], [6.347, -10.687], [7.942, -8.847], [8.906, -6.781], [9.279, -4.281], [10.277, -4.276], [10.32, 0.502], [10.325, 1.314], [8.846, 1.323], [3.413, 1.336], [3.432, 3.273], [-3.44, 3.342], [-3.463, 1.357], [-8.267, 1.374]]
// Low masonry rim follows the open OSM basin; there is no ground slab.
for(let i=0;i<rim.length;i++){
 const a=rim[i],b=rim[(i+1)%rim.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*.22,ny=dx/l*.22
 block(p,trim,[[a[0]-nx,a[1]-ny],[b[0]-nx,b[1]-ny],[b[0]+nx,b[1]+ny],[a[0]+nx,a[1]+ny]],0,.8,0)
}
box(-3,-2.1,3,2.1,0,2)
box(-2.6,-1.8,2.6,1.8,2,2.35)
// Concave splayed foot of the square shaft.
p.loft([rect(-2.4,-1.7,2.4,1.7).map(([x,y])=>[x,y,2.35]),rect(-1.6,-1.25,1.6,1.25).map(([x,y])=>[x,y,3.3]),rect(-1.45,-1.15,1.45,1.15).map(([x,y])=>[x,y,4.2])])
box(-1.45,-1.15,1.45,1.15,4.2,11.4)
box(-1.65,-1.35,1.65,1.35,11.4,11.85)
ellipsoid(p,[0,0,12.65],[1.05,1.05,1.05],20,12)
for(const [x,y] of [[-1,0],[1,0],[0,-.9],[0,.9]])eagle(p,x,y,11.7,1.25,false)
// Rear relief medallion and the broad moulded shaft foot.
ellipsoid(trim,[0,1.18,9.3],[.58,.08,.68],16,8)
ellipsoid(p,[0,1.24,9.3],[.3,.09,.43],10,6)
// Columbus standing in front of the shaft; four-and-a-half metre figure.
box(-1,-2.3,1,-1.1,2.1,2.65)
figure(p,0,-1.7,2.65,4.57,3,true)
// Prow below the figure, with the winged Discovery silhouette.
block(p,trim,[[-1,-1.6],[1,-1.6],[.6,-4],[0,-5.3],[-.6,-4]],.5,2.1,.1)
figure(p,0,-3.6,1.4,1.9,2,false)
for(const side of [-1,1]){
 ellipsoid(p,[side*.6,-3.5,2.7],[.7,.16,.3],8,5)
 // Seated side allegories, bent knees and draped shoulders.
 ellipsoid(p,[side*2.35,0,3.5],[.55,.65,1.15],10,6)
 ellipsoid(p,[side*2.45,-.65,2.8],[.6,.8,.45],10,6)
 ellipsoid(p,[side*2.35,-.1,4.65],[.32,.32,.4],10,6)
 for(const dx of [-.35,.35]){
  ellipsoid(p,[side*2.35+dx,-.35,3.9],[.18,.5,.22],8,5)
  ellipsoid(p,[side*2.35+dx,-.85,2.4],[.23,.3,.7],8,5)
 }
 box(side<0?-8:3,-1.2,side<0?-3:8,1.1,0,1.7)
 const x=side*7
 box(x-.9,-1.4,x+.9,1.2,1.7,2.2)
 ellipsoid(p,[x,0,2.75],[.65,1.15,.5],10,6)
 ellipsoid(p,[x,-.65,3.25],[.5,.5,.55],10,6)
 ellipsoid(p,[x,-1,3.2],[.3,.28,.25],8,5)
 for(const dx of [-.35,.35])ellipsoid(p,[x+dx,-.8,2.45],[.2,.65,.2],8,4)
}
await save('dc-columbus-memorial','Columbus Memorial Fountain',[38.896456,-77.006575],15.8,[{part:p,material:PALETTE.stone},{part:trim,material:PALETTE.trim}],6500)
