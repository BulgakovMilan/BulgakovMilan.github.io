# License & Provenance Notice — Liver, 8 Couinaud Segments, Portal Triad & Extrahepatic Biliary Tree HQ (`liver-biliary-hq.glb`)

## License
- **Derivative & Combined Asset License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json` and `public/models/body-{7,8,11,13,14}.bin` for all derivative hepatobiliary/vascular meshes and applying pure **CC BY 4.0** to all original Blender 5.3 parenchymal, ligamentous, Calot's triangle (`A. cystica`), and Couinaud I–VIII anatomical sculpts plus procedural `1024px` PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json`) declares `CC BY 4.0`. Before external commercial distribution or monetization, confirm the upstream DBCLS relicensing chain or honor `CC BY-SA 2.1 Japan` share-alike obligations. **ZERO `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.**

## Disk-Verified Source Chunk SHA-256 Locks (`public/models/`)
All 5 binary chunks and `atlas.json` were verified directly on disk and are re-verified at Blender build runtime:
- `public/models/atlas.json` — `1,335,285` bytes, SHA-256 `c359f4bcd2cba90b7411d66d5e9fc04dc81294d46cd5c1e8b212c824f2e5bbee`
- `public/models/body-7.bin` — `4,006,940` bytes, SHA-256 `06340f48478eb989cec117a558290c0cd54eeead9641b565cbb8aab255b4e56b`
- `public/models/body-8.bin` — `4,028,452` bytes, SHA-256 `18beacfdeadc8ad483d692672aae165f4323704cd7a9bfcbebbd703f5e268e25`
- `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
- `public/models/body-13.bin` — `4,004,548` bytes, SHA-256 `4c51b6be85d5b705d2b52b79b9ad1cdae0b65ad03c9402a2f2673c7633fd94f3`
- `public/models/body-14.bin` — `2,300,452` bytes, SHA-256 `58604526a0cd9e7dca4d8587cd9a42f9dd03ec6c4ebbc22a9bf017b31246f7e7`

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Included Verified Source Mesh IDs (20 unique deduplicated BP3D parts grouped into 11 pickable derivative structures):**
  1. `liver__lobus_caudatus` ← `FJ2816` (`FMA13365`, `body-11.bin`, Caudate lobe of liver)
  2. `liver__vena_portae_hepatis` ← `FJ1853` (`FMA50735`, `body-7.bin`, Hepatic portal vein)
  3. `liver__arteria_hepatica_propria` ← `FJ3078` (`FMA14771`, Common hepatic artery), `FJ3081` (`FMA14772`, Hepatic artery proper), `FJ3117` (`FMA70456`, Trunk of right hepatic artery), `FJ3095` (`FMA70457`, Trunk of left hepatic artery) (all `body-11.bin`)
  4. `liver__venae_hepaticae_dextra_media_sinistra` ← `FJ2416` (`FMA14338`, Right hepatic vein), `FJ2414` (`FMA14340`, Middle hepatic vein), `FJ2415` (`FMA14339`, Left hepatic vein) (all `body-8.bin`)
  5. `liver__vena_cava_inferior_sulcus` ← `FJ3441` (`FMA10951`, `body-13.bin`, retrohepatic/suprahepatic IVC) + `FJ3659` (`FMA10951`, `body-14.bin`, lower IVC trimmed at `Z >= 1.105 m`)
  6. `liver__ramus_dexter_et_sinister_portae` ← `FJ3122` (`FMA82695`, Trunk of right portal vein, `body-11.bin`), `FJ3102` (`FMA82697`, Trunk of left portal vein, `body-11.bin`), `FJ1913` (`FMA15414`, Right portal vein, `body-7.bin`), `FJ1893` (`FMA15415`, Left portal vein, `body-7.bin`)
  7. `liver__vesica_biliaris_fundus_corpus` ← `FJ2817` (`FMA7202`, `body-11.bin`, Gallbladder)
  8. `liver__collum_vesicae_et_ductus_cysticus` ← `FJ3080` (`FMA14539`, `body-11.bin`, Cystic duct)
  9. `liver__ductus_hepaticus_dexter_sinister` ← `FJ3123` (`FMA14669`, Right hepatic duct) + `FJ3096` (`FMA14670`, Left hepatic duct) (`body-11.bin`)
  10. `liver__ductus_hepaticus_communis` ← `FJ3079` (`FMA14668`, `body-11.bin`, upper common hepatic duct portion `Z >= 1.158 m`)
  11. `liver__ductus_choledochus` ← `FJ3079` (`FMA14668`, `body-11.bin`, distal common bile duct portion `Z < 1.158 m`)
- **Explicitly Deduplicated / Blocked BP3D Artifacts (excluded at build runtime and schema-blocked):**
  - `FJ3082` (`FMA71904`, `body-11.bin`) — duplicate Pre-hepatic portal vein overlapping canonical `FJ1853` (`body-7.bin`).
  - `FJ1883` (`FMA71889`, `body-7.bin`) — duplicate caudate biliary tributary identical bbox to `FJ3094`.
  - `FJ2404` (`FMA15415`, `body-8.bin`) & `FJ2405` (`FMA15414`, `body-8.bin`) — severely open-boundary (`2,200` / `1,412` open boundary edges) fragmented portal vein duplicates overlapping `FJ1893`/`FJ3102` and `FJ1913`/`FJ3122`.
  - `FJ2409` (`FMA15745`, `body-8.bin`) & `FJ1858` (`FMA15747`, `body-7.bin`) — mislabeled/obsolete open-boundary hepatovenous shells (`"segment VII"` duplicating VI `FJ2822`; obsolete `"segment IX"` duplicating `FJ2823`).

## Honest Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Direct disk audit of `public/models/atlas.json` proves that unified hepatic parenchyma (`FMA7197` *Liver*), classical right/left/quadrate lobes, peritoneal hepatic ligaments, `Area nuda`, and `Arteria cystica` are **absent (`0` meshes)** in `atlas.json` (and the `system: "venous"` hepatovenous segment shells `FJ2818`–`FJ2824` have `360–2,892` open boundary holes and mislabeled duplicates). Accordingly, the following **9 interactive structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"`, `sourceIds: []`, `conceptId: null`) are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), spatially calibrated to the real BP3D vascular/biliary/diaphragm/caudate landmarks:
1. `liver__lobus_hepatis_dexter` (+ anterior parenchymal cutaway lid `liver__lobus_hepatis_dexter__lid`)
2. `liver__lobus_hepatis_sinister`
3. `liver__lobus_quadratus`
4. `liver__area_nuda_et_lig_coronarium`
5. `liver__ligamentum_falciforme_et_teres`
6. `liver__fissura_ligamenti_venosi`
7. `liver__porta_hepatis`
8. `liver__trigonum_cystohepaticum_calot` (hepatocystic / Calot's triangle surgical X-Ray frame + clean-room `Arteria cystica`)
9. `liver__segmenta_couinaud_i_viii` (watertight Couinaud I–VIII segmentation & Cantlie's principal plane overlay)

## Clean-Room Declaration
- 0% proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, or Prometheus were copied, ripped, extracted, or traced.
- 0% OpenStax `CC BY-NC-SA 4.0` illustrations were copied or traced (text facts-only verification).
- 0% `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this pure `CC BY 4.0` asset.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_liver_biliary_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/liver-biliary/LIVER_BILIARY_MEDICAL_REVIEW_CHECKLIST.md`.
