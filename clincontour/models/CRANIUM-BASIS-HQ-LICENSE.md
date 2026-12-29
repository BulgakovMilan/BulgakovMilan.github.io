# Cranium Base & Calvaria (`Basis cranii interna et externa, calvaria`) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing
- **Bundled skeletal geometry source (pure CC BY 4.0 bundle — ZERO `CC BY-SA` Z-Anatomy mesh mixing):** BodyParts3D / Anatomography 4.0 bundled cranial osteology verified directly on disk in `public/models/`:
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - **8 Neurocranial Bones (`36,040` raw triangles combined):**
      - `FJ3200` (`FMA52734`) — **Frontal bone (`Os frontale`)** (`3,315` raw vertices / `5,112` raw triangles; bisected horizontally at `y = 1.638 m` into skull base + removable Calvaria cap with 3-layer `Diploe` rim)
      - `FJ3199` (`FMA52740`) — **Ethmoid bone (`Os ethmoidale`)** (`5,334` raw vertices / `8,618` raw triangles)
      - `FJ3394` (`FMA52736`) — **Sphenoid bone (`Os sphenoidale`)** (`2,791` raw vertices / `4,238` raw triangles)
      - `FJ3386` (`FMA52738`) — **Right temporal bone (`Os temporale dextrum`)** (`1,976` raw vertices / `2,906` raw triangles)
      - `FJ3281` (`FMA52739`) — **Left temporal bone (`Os temporale sinistrum`)** (`1,835` raw vertices / `2,828` raw triangles)
      - `FJ3309` (`FMA52735`) — **Occipital bone (`Os occipitale`)** (`2,938` raw vertices / `4,912` raw triangles; bisected at `y = 1.638 m` into skull base + upper Calvaria squama)
      - `FJ3380` (`FMA52788`) — **Right parietal bone (`Os parietale dextrum`)** (`2,734` raw vertices / `3,694` raw triangles; bisected at `y = 1.638 m`)
      - `FJ3274` (`FMA52789`) — **Left parietal bone (`Os parietale sinistrum`)** (`2,927` raw vertices / `3,732` raw triangles; bisected at `y = 1.638 m`)
    - **5 Palatal & Choanal Alignment Bones (`Basis cranii externa` — `Palatum osseum` & `Choanae`):**
      - `FJ3375` (`FMA53649`) — **Right maxilla (`Maxilla dextra`)** (`2,591` raw vertices / `3,660` raw triangles)
      - `FJ3269` (`FMA53650`) — **Left maxilla (`Maxilla sinistra`)** (`2,678` raw vertices / `3,598` raw triangles)
      - `FJ3379` (`FMA53655`) — **Right palatine bone (`Os palatinum dextrum`)** (`994` raw vertices / `1,486` raw triangles)
      - `FJ3273` (`FMA53656`) — **Left palatine bone (`Os palatinum sinistrum`)** (`986` raw vertices / `1,606` raw triangles)
      - `FJ3395` (`FMA9710`) — **Vomer (`Vomer`)** (`820` raw vertices / `1,586` raw triangles)
  - **Read-Only Spatial Alignment Anchors (`public/models/atlas.json` + binary chunks, SHA-256 verified at build time — zero raw anchor meshes copied directly into GLB):**
    - `public/models/body-5.bin` (`4,022,564` bytes, SHA-256 `32a967198ffed45839968228898f3d246c67f86fb26892c3ae270be30e2f1149`): `FJ1682`/`FMA3949` & `FJ1682M`/`FMA4062` (Right/Left internal carotid arteries), `FJ1725`/`FMA3958` & `FJ1725M`/`FMA4066` (Right/Left vertebral arteries)
    - `public/models/body-6.bin` (`4,035,584` bytes, SHA-256 `1c98dae807210cc51a4abc806134727c9544155cad0cc328cf2e1ae1f954d3ff`): `FJ1796`/`FMA13889` (Pituitary gland), `FJ1771`/`FJ1818`/`FMA62045` (Optic chiasm)
    - `public/models/body-14.bin` (`2,300,452` bytes, SHA-256 `58604526a0cd9e7dca4d8587cd9a42f9dd03ec6c4ebbc22a9bf017b31246f7e7`): `FJ3585`/`FMA4754` & `FJ3485`/`FMA4762` (Right/Left internal jugular veins)
    - `public/models/body-0.bin` (`4,019,496` bytes, SHA-256 `b33b2b5aac20f35fbf6871f916607bf3c4d386321c8c0fdadcca6b5d24e3641e`): `FJ1364`/`FJ1313` (CN II), `FJ1372`/`FJ1344` (CN III), `FJ1381`/`FJ1330` (CN IV)
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Relicensing Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **No Share-Alike Z-Anatomy Mixing:** Zero `CC BY-SA 4.0` meshes from Z-Anatomy (`https://anatomiaaperta.org/licensing-attribution/`) were imported or mixed into this `CC BY 4.0` cranial base GLB.

## 2. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_cranium_basis_hq.py`:
- `public/models/cranium-basis-hq.glb` — glTF 2.0 binary combining:
  - **Skeletal submeshes (`geometryOrigin: "bodyparts3d_4_0_derivative"`):** All 8 neurocranial bones (`~115k–140k` HQ triangles) + 5 palatal/choanal alignment bones (`~18k` triangles) partitioned across **all 28 mandatory Sapin/TA98 landmarks**, including a removable horizontal **Calvaria cap** (`y = 1.638 m`) exposing a 3-layer **`Lamina externa` / spongy `Diploe` / `Lamina interna`** cross-section rim on both base and cap, serrated cranial sutures, glossy hyaline **`Condyli occipitales`**, sculpted endocranial relief (`Crista galli`, `Lamina cribrosa`, `Eminentia cruciformis`, `Sulci sinuum`, `Sulci arteriosi` at `Pterion`), **dual pre- AND post-decimation KDTree + 1-ring smoothed BVH thin-bone safety guard (`>= 1.2 mm`)** protecting ultra-thin `Pars orbitalis`, `Lamina cribrosa`, `Lamina papyracea`, `Tegmen tympani`, and squamous temporal bone, `1024px` isotropic PBR maps, and `24`-ray BVH vertex AO (`COLOR_0`).
  - **Original Blender 5.3 Sculpted Auxiliary Geometry (`geometryOrigin: "original_blender_53_hq_sculpt"`, `sourceId: null`):**
    - **13 toggleable X-Ray CN I–XII, vascular & dural venous sinus passage guides** (`cranium_guide__*`) threading through their verified skull-base foramina (including `A. carotis interna` crossing *superiorly over* the fibrocartilage plug of `Foramen lacerum`, `A. meningea media` fanning across `Pterion`, `V. jugularis interna` + CN IX–XI through `Foramen jugulare`, and right-dominant dural venous sinuses).
    - **2 toggleable pneumatic paranasal sinus cutaways** (`cranium_sinus__sinus_frontalis` and `cranium_sinus__cellulae_ethmoidales`).
- `public/models/cranium-basis-hq.json` — structured 28-landmark manifest, 13-bone dual pre/post-decimation BVH thin-bone audit, 13 passage guide & 2 sinus cutaway records, surface-snapped 3D pins, SHA-256 locks, and medical review gate metadata.
- `assets/blender/cranium-basis-hq-v1.blend` — reproducible Blender 5.3 source project with packed `1024px` procedural textures.
- `docs/hq-anatomy-2026-11-23/cranium-basis/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/cranium-basis/CRANIUM_BASIS_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist / skull-base neurosurgeon sign-off checklist covering all 28 landmarks, CN I–XII foramina, sinus drainage, and normal variations.

## 3. Clean-Room, Secondary Reference Compliance & Honest Upstream Source Gaps
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy app were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & nomenclature ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature, fossa boundaries, CN I–XII foramina table, and sinus drainage rules only; zero textbook scans or plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — 3-step cranial base staircase elevation, diploic thickness vs thin `Pars orbitalis`/`Tegmen tympani`, and sinus pneumatization verification only (verify NLM Data License Agreement before commercial use).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.2 The Skull (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull`, **CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)**) — strictly facts-only cross-reference; **ZERO OpenStax illustrations copied or traced**.
- **Honest Upstream Source Gaps (`BodyParts3D 4.0`):** `atlas.json` contains **`0`** meshes for `CN I`, `CN V` (`V1`/`V2`/`V3`), `CN VI`, `CN VII`, `CN VIII`, `CN IX`, `CN X`, `CN XI`, `CN XII`, `A. meningea media`, or dural venous sinuses (`Sinus sagittalis superior`, `transversus`, `sigmoideus`, `cavernosus`); therefore the 13 interactive X-Ray skull-base passage guides and 2 pneumatic paranasal sinus cutaways are authored cleanly as original Blender 5.3 geometry (`geometryOrigin: "original_blender_53_hq_sculpt"`, `sourceId: null`) anchored to verified skeletal foramina and bundled vessel/optic anchors.

## 4. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **28 Cranium Base & Calvaria landmarks**, 13 X-Ray CN I–XII / vascular passage guides, and 2 paranasal sinus cutaways are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomist / skull-base neurosurgeon in `docs/hq-anatomy-2026-11-23/cranium-basis/CRANIUM_BASIS_MEDICAL_REVIEW_CHECKLIST.md`.
