/** Columbus Plaza paired granite bowl fountains. NPS cultural landscape:
 * https://home.nps.gov/articles/600242.htm . Shape from the user's fourth
 * and fifth Commons photo batches (full attribution in catalog). Estimated
 * bowl diameter 3.8m, overall height 3.5m, lower basin diameter 6.6m.
 * Placements centered on OSM circular basin ways 911650912/913.
 * Only the fountain itself is modeled; detached balustrades remain separate.
 */
import {Part} from './mesh'
import {PALETTE,finish} from './palette'
import {lathe,save} from './chi-merchandise-mart'
const stone=new Part(),rim=new Part(),nozzle=new Part()
lathe(stone,0,0,[[0,0],[3.65,0],[3.65,.18],[3.5,.18],[3.5,.35],[3.35,.35],[3.35,.55],[3.25,.55],[3.25,.95],[3.15,1.08],[3,1.08],[3,.47],[0,.47]],40)
lathe(rim,0,0,[[0,.47],[1.35,.47],[1.35,.95],[1.28,1.08],[1.05,1.18],[.9,1.3],[.58,1.4],[.5,1.7],[.56,1.95],[.8,2.1],[1.15,2.2],[1.5,2.43],[1.73,2.7],[1.86,3],[1.9,3.2],[1.96,3.24],[1.96,3.34],[1.82,3.37],[1.75,3.15],[1.6,2.92],[1.3,2.85],[.85,2.75],[.3,2.72],[0,2.72]],40)
lathe(nozzle,0,0,[[.22,2.72],[.22,2.8],[.13,2.85],[.13,3.38],[.1,3.45],[0,3.53]],12)
await save('dc-columbus-bowl-fountain','Columbus Plaza Bowl Fountain',[38.896855,-77.0070624],0,[{part:stone,material:PALETTE.stone},{part:rim,material:finish('granite',0xc6b796)},{part:nozzle,material:PALETTE.patina}])
