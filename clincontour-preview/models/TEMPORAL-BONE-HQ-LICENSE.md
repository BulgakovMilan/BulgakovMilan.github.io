# Temporal Bone (`Os temporale`) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing
- **Bundled geometry source:** BodyParts3D / Anatomography 4.0 bundled cranial osteology & vascular anchors verified in `public/models/`:
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - `FJ3386` (`FMA52738`) — **Right temporal bone** (`1,976` raw vertices / `2,906` raw triangles)
    - `FJ3281` (`FMA52739`) — **Left temporal bone** (`1,835` raw vertices / `2,828` raw triangles)
  - `public/models/body-5.bin` (`4,022,564` bytes, SHA-256 `32a967198ffed45839968228898f3d246c67f86fb26892c3ae270be30e2f1149`; metadata in `public/models/atlas.json`):
    - `FJ1682` (`FMA3949`) — **Right internal carotid artery** (`220` vertices, spatial 3D centerline anchor for `Canalis caroticus`)
    - `FJ1682M` (`FMA4062`) — **Left internal carotid artery** (`223` vertices, spatial 3D centerline anchor for `Canalis caroticus`)
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Relicensing Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **No Share-Alike Z-Anatomy Mixing:** Zero `CC BY-SA 4.0` meshes from Z-Anatomy (`https://anatomiaaperta.org/licensing-attribution/`) were imported or mixed into this `CC BY 4.0` temporal bone GLB.

## 2. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_temporal_bone_hq.py`:
- `public/models/temporal-bone-hq.glb` — glTF 2.0 binary combining:
  - **18 outer cortical osteological landmark submeshes per side** (`temporal_R__*` / `temporal_L__*`, tagged `geometryOrigin: "bodyparts3d_4_0_derivative"`): manifold-welded, edge-refined, Catmull-Clark level-2 subdivided (`~45,000–60,000` triangles/side), sculpted with genuine external/endocranial osteological relief under a strict `>= 1.8 mm` multi-ray BVH cortical thickness guard, unified seamless smooth normals, `1024px` isotropic cranial bone PBR (zero diagonal striping), and `24`-ray BVH vertex AO (`COLOR_0`).
  - **4 original Blender 5.3 3D internal canal & cavity submeshes per side** (`canalis_caroticus`, `canalis_nervi_facialis`, `canalis_musculotubarius`, `cavitas_tympani_cutaway`, tagged `geometryOrigin: "original_blender_53_hq_sculpt"`): true hollow L-shaped `Canalis caroticus` anchored to `FJ1682`/`FJ1682M`, 3-segment Z-shaped `Canalis nervi facialis` with `Canaliculus chordae tympani`, double-barreled `Canalis musculotubarius` with horizontal `Septum canalis musculotubarii`, and hollow 6-walled `Cavitas tympani` pocket visible in X-Ray mode.
- `public/models/temporal-bone-hq.json` — structured 22-landmark manifest, bilateral topology & BVH cortical thickness audit, surface-snapped pin coordinates/normals, SHA-256 lock, and medical review gate metadata.
- `assets/blender/temporal-bone-hq-v1.blend` — reproducible Blender 5.3 source project with packed procedural textures.
- `docs/hq-anatomy-2026-11-23/temporal-bone/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/temporal-bone/TEMPORAL_BONE_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist / ENT-neurosurgeon sign-off checklist covering all 22 landmarks and 8 Sapin temporal bone canals.

## 3. Clean-Room & Secondary Reference Compliance
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy app were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & nomenclature ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature and clinical/canal relations only; zero textbook scans or plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — cross-sectional geometry reference only (verify NLM Data License Agreement before commercial use).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.2 The Skull (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull`, **CC BY-NC-SA 4.0**) — strictly facts-only study; **ZERO OpenStax NC-SA illustrations copied or traced**.

## 4. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **22 landmarks** and all **8 temporal bone canals** are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomy specialist / ENT-neurosurgeon in `docs/hq-anatomy-2026-11-23/temporal-bone/TEMPORAL_BONE_MEDICAL_REVIEW_CHECKLIST.md`.
