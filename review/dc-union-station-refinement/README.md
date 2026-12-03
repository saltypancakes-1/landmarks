# Union Station and Columbus Plaza refinement

The station's front was revised against the five photo batches supplied by the
creator. The old model placed pawn-shaped figures above a short attic. The new
model puts six draped figures in front of the taller attic, aligns six engaged
Ionic columns with their plinths, adjusts the three arch openings, and adds four
carriage-pavilion eagles. The detail LOD adds volutes, robe folds, held attributes,
upper wing windows and open balustrades. The inherited main roofs are retained.

Separate assets and placements add the American Legion Freedom Bell, Columbus
Memorial Fountain, two bowl fountains and three American flagpoles. The bowls
share a rotationally symmetric asset (bearing zero); the poles share an asset.
The bell includes its open steel frame, crown bolts, skirt rings and clapper.
The monument includes its OSM basin rim, shaft, globe/eagles, Columbus, seated
allegories, lions, ship prow and rear medallion. The poles use the NPS-published
112-foot height, patterned flags and eagle finials. Flags depict an illustrative
wind pose at full staff, rather than the temporary half-staff position in a photo.

## Comparison and remaining differences

`before-after.png` compares the old and new station from the south and southwest.
`sheet-1.png` provides terrain-supported day/night views of all eight placements.
The supplied photos were inspected inline; they are not redistributed here.
Photographic credits and links supplied by the creator are retained as a complete
reference bundle in each catalog model. Individual photo-to-page matches that
were not independently established are not asserted by the bundle titles.

The sculpture is deliberately abstract. Faces, inscriptions, fine feathers,
weathering, individual fingers, lion manes and precise robe carving are omitted.
The statue attributes and seated figures remain approximate, not sculptural
replicas. The bell dimensions, fountain heights and small mouldings are scaled
from photos. The fountain enclosures and detached plaza lamps are not included.
The station's rear service elevation remains simpler than the real building;
no new rear photograph was supplied. No seasonal wreaths or temporary fencing
are modeled. No photographic textures or commercial-map imagery were used.

OSM building ways 911650912/913 provide the circular fountain centers and are
replaced, as is pedestal way 917185269. The monument basin follows way 917185267
of relation 12445569. Bell and flagpole positions use their mapped OSM nodes.
The station's existing replacement outlines remain unchanged. The cached May
2026 DC extract reports no remaining unlisted building overlaps.

## Terrain and verification

Terrain sheets/checks use the repository's current rigid-placement logic with
Terrarium tiles generated from the cached DC bare-earth DEM, not live Mapterhorn
tiles. All seven plaza additions pass the sampled base/top checks. The unchanged
station rear concourse has an existing terrain conflict: the northern low roof
can be buried by up to 1.71m in this terrain approximation. Its inherited massing
is retained rather than raising the entire building to hide the conflict.

Low station: 6,229 triangles, 228,524 bytes. High station: 16,885 triangles,
505,464 bytes. All additions are below 5,000 triangles and 250KB. No textures.
Catalog validation, TypeScript (6GB heap), and all 90 tests pass. Initial default
TypeScript execution exhausted its heap; rerun with the larger heap passed.

Regenerate the contact sheets with:

```sh
bun run sheet --terrain --branch-diff --out review/dc-union-station-refinement
```

The full catalog build passed from an isolated checkout of this revision
(2,843 placements / 3,299 model files). The checkout includes two Git commits,
so history validation is explicitly partial rather than a full-history rebuild.
Headless Chromium checks passed for all five model types: loaded 3D viewer,
creator/AI credits, source links, downloads, night switching, and Union Station's
High/Low LOD selector. Shared placements are separately covered by catalog and
terrain checks. `git diff --check` passes.
