/** American Legion Freedom Bell. Original geometry from the user's visible
 * Commons photos: NPS Photo (public domain), page/80132502; T. H. Kelly
 * (CC BY-SA 3.0), page/28230907; full reference bundle in catalog metadata.
 * OSM node/358955061 supplies location. Bell/frame dimensions are photo
 * estimates: 2.4m mouth, 2.6m bell body, 4m portal. The bell is a twice-scale
 * Liberty Bell replica (NPS). Patina, hollow mouth, crown bolts and the open
 * steel portal follow the front/reverse photos. Text and weathering omitted.
 */
import {Part} from './mesh'
import {PALETTE,finish} from './palette'
import {block,rect,lathe,save} from './chi-merchandise-mart'
import {ellipsoid} from './union-sculpture'
const bronze=new Part(),steel=new Part(),bolts=new Part()
const box=(p:Part,x:number,y:number,X:number,Y:number,z:number,Z:number)=>block(p,p,rect(x,y,X,Y),z,Z,0)
// Hollow rolled mouth and flared shoulder, not a solid cone.
lathe(bronze,0,0,[[1.11,.75],[1.24,.75],[1.25,.84],[1.19,.96],[1.12,1.08],[1,1.2],[.86,1.55],[.76,2],[.73,2.52],[.72,2.7],[.67,2.85],[.5,2.98],[.25,3.06],[0,3.06]],32)
for(const [r,z] of [[1.24,.83],[1.13,1.08],[.735,2.45],[.735,2.58],[.72,2.7]] as [number,number][])lathe(bronze,0,0,[[r-.01,z-.02],[r+.018,z],[r-.01,z+.02]],32)
lathe(steel,0,0,[[.07,.23],[.08,.64],[.17,.73],[.18,.88],[.06,1.1],[.06,2.5]],12)
for(const x of [-.3,.3]){
 box(bronze,x-.13,-.13,x+.13,.13,3,3.43)
 ellipsoid(bolts,[x,-.15,3.25],[.13,.065,.13],6,4)
}
box(bronze,-.07,-.19,.07,.19,3,3.52)
// I sections show webs, front/back flanges and the clear span above the bell.
for(const x of [-1.6,1.6]){
 box(steel,x-.07,-.3,x+.07,.3,0,4)
 for(const y of [-.3,.24])box(steel,x-.19,y,x+.19,y+.06,0,4)
}
for(const z of [3.4,3.96])box(steel,-1.7,-.3,1.7,.3,z,z+.06)
for(const [a,b] of [[-1.6,-.72],[.72,1.6],[-.05,.05]])box(steel,a,-.04,b,.04,3.45,3.96)
for(const side of [-1,1]){
 const a=side*.09,b=side*.7
 steel.quad([a,-.06,3.45],[a+side*.08,-.06,3.45],[b+side*.08,-.06,3.96],[b,-.06,3.96])
 steel.quad([b,.06,3.96],[b+side*.08,.06,3.96],[a+side*.08,.06,3.45],[a,.06,3.45])
}
await save('dc-freedom-bell','American Legion Freedom Bell',[38.8965674,-77.0065333],15.8,[{part:bronze,material:PALETTE.patina},{part:steel,material:finish('frame',0x4a4f57)},{part:bolts,material:PALETTE.metal}])
