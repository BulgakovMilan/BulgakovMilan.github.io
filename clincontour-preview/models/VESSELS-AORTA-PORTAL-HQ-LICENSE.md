# License & Provenance Notice — Systemic Angiology HQ (`vessels-aorta-portal-hq.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json` and `public/models/body-{7,8,9,11,13,14}.bin` for all derivative vascular meshes and applying CC BY 4.0 to the combined model, original Blender 5.3 C1 bifurcation fillets, clean-room portocaval anastomoses & Nutcracker clamp sculpt, and procedural `1024px` PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations. **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.**

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Chunks (all 6 chunks SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-7.bin` — `4,006,940` bytes, SHA-256 `06340f48478eb989cec117a558290c0cd54eeead9641b565cbb8aab255b4e56b`
  - `public/models/body-8.bin` — `4,028,452` bytes, SHA-256 `18beacfdeadc8ad483d692672aae165f4323704cd7a9bfcbebbd703f5e268e25`
  - `public/models/body-9.bin` — `4,018,260` bytes, SHA-256 `0aa8aa09a379a2d759872659a2ef68fc4510ee37e435c4ebc63ee679722a4547`
  - `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
  - `public/models/body-13.bin` — `4,004,548` bytes, SHA-256 `4c51b6be85d5b705d2b52b79b9ad1cdae0b65ad03c9402a2f2673c7633fd94f3`
  - `public/models/body-14.bin` — `2,300,452` bytes, SHA-256 `58604526a0cd9e7dca4d8587cd9a42f9dd03ec6c4ebbc22a9bf017b31246f7e7`
- **Included Source Mesh IDs (47 disk-verified, deduplicated BP3D meshes grouped into 21 pickable derivative structures):**
  - **1. Thoracic Aorta & Arch (8 parts → 5 structures):**
    - Ascending aorta (`FJ3413`, `FMA3736`, `body-13.bin`) & Arch of aorta (`FJ3411`, `FMA3768`, `body-13.bin`) → `vasc__aorta_ascendens_arcus`
    - Brachiocephalic artery (`FJ3417`, `FMA3932`, `body-13.bin`) → `vasc__truncus_brachiocephalicus`
    - Right & Left common carotid arteries (`FJ3564` `FMA3941`, `FJ3483` `FMA4058`, `body-14.bin`) → `vasc__aa_carotides_communes`
    - Right & Left subclavian arteries (`FJ3579` `FMA3953` in `body-14.bin`, `FJ3479` `FMA4694` in `body-13.bin`) → `vasc__aa_subclaviae`
    - Descending thoracic aorta (`FJ1931`, `FMA87217`, `body-7.bin`) → `vasc__aorta_thoracica`
  - **2. Abdominal Aorta & Unpaired Visceral Trunks (7 parts → 4 structures):**
    - Abdominal aorta (`FJ1932`, `FMA3789`, `body-7.bin`) → `vasc__aorta_abdominalis`
    - Celiac trunk & triad (`FJ3421` `FMA14812` `body-13.bin`, `FJ3078` `FMA14771` Common hepatic `body-11.bin`, `FJ2562` `FMA14773` Splenic `body-9.bin`, `FJ3499` `FMA14768` Left gastric `body-14.bin`) → `vasc__truncus_coeliacus`
    - Superior mesenteric artery (`FJ1928`, `FMA14749`, `body-7.bin` — canonical ONLY; duplicate `FJ2011` blocked) → `vasc__arteria_mesenterica_superior`
    - Inferior mesenteric artery (`FJ3442`, `FMA14750`, `body-13.bin`) → `vasc__arteria_mesenterica_inferior`
  - **3. Paired Visceral & Iliac Arteries (8 parts → 3 structures):**
    - Right & Left renal arteries (`FJ2038` `FMA14752`, `FJ2046` `FMA14753`, `body-7.bin`) → `vasc__arteriae_renales`
    - Right & Left common iliac arteries (`FJ3565` `FMA14765` `body-14.bin`, `FJ3464` `FMA14766` `body-13.bin`) → `vasc__arteriae_iliacae_communes`
    - Right & Left internal & external iliac arteries (`FJ3569` `FMA18809` `body-14.bin`, `FJ3468` `FMA18810` `body-13.bin`, `FJ3567` `FMA18806` `body-14.bin`, `FJ3466` `FMA18807` `body-13.bin`) → `vasc__arteriae_iliacae_internae_externae`
  - **4. Caval, Azygos & Renal Venous System (18 parts → 5 structures):**
    - Superior vena cava & R/L brachiocephalic veins (`FJ3645` `FMA4720`, `FJ3583` `FMA4751`, `FJ3482` `FMA4761`, `body-14.bin`) → `vasc__vena_cava_superior_brachiocephalicae`
    - Azygos, Hemiazygos & Accessory hemiazygos veins (`FJ3416` `FMA4838` `body-13.bin`, `FJ3434` `FMA4944` `body-13.bin`, `FJ1981` `FMA5011` `body-7.bin`) → `vasc__vena_azygos_hemiazygos`
    - Inferior vena cava (upper/lower) & R/M/L hepatic veins (`FJ3441` `FMA10951` `body-13.bin`, `FJ3659` `FMA10951` `body-14.bin`, `FJ2416` `FMA14338`, `FJ2414` `FMA14340`, `FJ2415` `FMA14339` in `body-8.bin`) → `vasc__vena_cava_inferior_hepaticae`
    - Right & Left renal veins & Left testicular vein (`FJ3577` `FMA14335` `body-14.bin`, `FJ3477` `FMA14336` `body-13.bin`, `FJ3533` `FMA14345` `body-14.bin`) → `vasc__venae_renales_nutcracker`
    - Common & External iliac veins (`FJ3566` `FMA21387` `body-14.bin`, `FJ3465` `FMA21388` `body-13.bin`, `FJ3568` `FMA18885` `body-14.bin`, `FJ3484` `FMA18886` `body-14.bin`) → `vasc__venae_iliacae`
  - **5. Portal Venous System (6 parts → 4 derivative structures):**
    - Hepatic portal vein & R/L portal branches (`FJ1853` `FMA50735`, `FJ1913` `FMA15414`, `FJ1893` `FMA15415`, `body-7.bin`) → `vasc__vena_portae_hepatis`
    - Splenic vein (`FJ3641`, `FMA14331`, `body-14.bin`) → `vasc__vena_splenica`
    - Superior mesenteric vein (`FJ3647`, `FMA14332`, `body-14.bin`) → `vasc__vena_mesenterica_superior`
    - Inferior mesenteric vein (`FJ3443`, `FMA15391`, `body-13.bin`) → `vasc__vena_mesenterica_inferior`
- **Explicitly Deduplicated / Blocked BP3D Artifacts (excluded at build runtime and schema-blocked):**
  - `FJ2011` (`FMA14749`, `body-7.bin`) — duplicate Superior mesenteric artery with identical bounding box to canonical `FJ1928`.
  - `FJ3420` (`body-13.bin`), `FJ3544` (`body-14.bin`), `FJ3640` (`body-14.bin`) — fragmented/duplicate Splenic artery meshes (`FMA14773`) overlapping canonical `FJ2562` (`body-9.bin`).

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 (`public/models/atlas.json`) does not contain standalone clinical portocaval anastomosis plexuses or a Nutcracker syndrome anatomical highlight collar, the following **1 interactive structure** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) plus disclosed C1 organic bifurcation saddle fillets on coarse BP3D junctions are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), tightly calibrated to the real BP3D vessels and context organ coordinates:
1. `vasc__anastomoses_portocavales_xray` — Sculpted clinical portocaval & cavocaval X-Ray overlay containing:
   - Lower esophageal variceal plexus (`V. gastrica sinistra` ↔ `Vv. oesophageales` → `V. azygos`/`V. hemiazygos`)
   - Rectal venous plexus (`V. rectalis superior` from `VMI` ↔ middle/inferior rectal caval tributaries)
   - Paraumbilical "caput Medusae" plexus (`Ramus sinister v. portae` along `Lig. teres hepatis` → umbilical venous star)
   - Cavocaval ascending lumbar link (`Vv. lumbales ascendentes` linking iliac veins to `V. azygos` / `V. hemiazygos`)
   - Nutcracker syndrome aortomesenteric clamp collar encircling `V. renalis sinistra` (`FJ3477`) between `Aorta abdominalis` (`FJ1932`) and `A. mesenterica superior` (`FJ1928`).

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed.
- 0% `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this pure `CC BY 4.0` asset.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_vessels_aorta_portal_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/vessels-arteries-veins/VESSELS_AORTA_PORTAL_MEDICAL_REVIEW_CHECKLIST.md`.
