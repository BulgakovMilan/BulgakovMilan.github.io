# Sphenoid Bone (`Os sphenoidale`) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing
- **Bundled geometry source:** BodyParts3D / Anatomography 4.0 bundled cranial osteology & neurovascular spatial anchors verified in `public/models/`:
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - `FJ3394` (`FMA52736`) — **Sphenoid bone (`Os sphenoidale`)** (`2,791` raw vertices / `4,238` raw triangles; `11.14 × 6.96 × 5.46 cm`)
  - `public/models/body-6.bin` (`4,035,584` bytes, SHA-256 `1c98dae807210cc51a4abc806134727c9544155cad0cc328cf2e1ae1f954d3ff`; metadata in `public/models/atlas.json`):
    - `FJ1796` (`FMA13889`) — **Pituitary gland (`Hypophysis`)** (spatial anchor for `Fossa hypophysialis`)
    - `FJ1771` / `FJ1818` (`FMA62045`) — **Optic chiasm (`Chiasma opticum`)** (spatial anchor for `Sulcus prechiasmaticus`)
  - `public/models/body-5.bin` (`4,022,564` bytes, SHA-256 `32a967198ffed45839968228898f3d246c67f86fb26892c3ae270be30e2f1149`; metadata in `public/models/atlas.json`):
    - `FJ1682` (`FMA3949`) / `FJ1682M` (`FMA4062`) — **Right / Left Internal carotid artery** (spatial 3D centerline anchor for `Sulcus caroticus`)
  - `public/models/body-0.bin` (`4,019,496` bytes, SHA-256 `b33b2b5aac20f35fbf6871f916607bf3c4d386321c8c0fdadcca6b5d24e3641e`; metadata in `public/models/atlas.json`):
    - `FJ1364` (`FMA50875`) / `FJ1313` (`FMA50878`) — **Right / Left Optic nerve [II]** (spatial 3D centerline anchor for `Canalis opticus`)
    - `FJ1344` (`FMA52576`), `FJ1372` (`FMA52574`), `FJ1381` (`FMA50881`), `FJ1363` (`FMA52622`) — **Orbital CN III, IV, V1** (spatial anchor for `Fissura orbitalis superior`)
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Relicensing Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **No Share-Alike Z-Anatomy Mixing:** Zero `CC BY-SA 4.0` meshes from Z-Anatomy (`https://anatomiaaperta.org/licensing-attribution/`) were imported or mixed into this `CC BY 4.0` sphenoid bone GLB.

## 2. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_sphenoid_hq.py`:
- `public/models/sphenoid-bone-hq.glb` — glTF 2.0 binary combining:
  - **20 pickable outer cortical Sapin/TA98 osteological landmarks + neutral `bone_corpus`** (`sphenoid__*`, tagged `geometryOrigin: "bodyparts3d_4_0_derivative"`): manifold-welded, edge-refined, Catmull-Clark level-2 subdivided (`~50,000–66,000` outer cortical triangles), sculpted with genuine cranial-base osteological relief under a strict `>= 1.6 mm` dual-ray BVH wall-thickness guard on thin wings, pterygoid laminae & sinus walls, unified welded split-normals (zero shading seams), `1024px` isotropic cortical/sellar/suture/sinus bone PBR (zero diagonal striping), and `24`-ray Fibonacci-hemisphere BVH vertex AO (`COLOR_0`).
  - **6 original Blender 5.3 bilateral X-Ray 3D passage guides** (`sphenoid_guide__*`, tagged `geometryOrigin: "original_blender_53_hq_sculpt"`): toggleable neurovascular trajectories traversing measured `FJ3394` apertures for `Canalis opticus` (CN II + `a. ophthalmica`), `Fissura orbitalis superior` (CN III/IV/V1/VI + `v. ophthalmica sup.`), `Foramen rotundum` (V2), `Foramen ovale` (V3), `Foramen spinosum` (`a. et v. meningea media`), and `Canalis pterygoideus` (`n., a. et v. canalis pterygoidei`).
  - **1 original Blender 5.3 internal pneumatic sinus chamber** (`sphenoid_cavity__sinus_sphenoidalis`, tagged `geometryOrigin: "original_blender_53_hq_sculpt"`): paired asymmetric `Sinus sphenoidalis` chambers + midline `Septum sinuum sphenoidalium` revealed in X-Ray mode and sagittal cutaway QA.
- `public/models/sphenoid-bone-hq.json` — structured 20-landmark + 6-passage-guide manifest, topology & dual-ray BVH wall-thickness audit, surface-snapped pin coordinates/normals, SHA-256 lock, and medical review gate metadata.
- `assets/blender/sphenoid-bone-hq-v1.blend` — reproducible Blender 5.3 source project with packed procedural textures.
- `docs/hq-anatomy-2026-11-23/sphenoid-bone/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/sphenoid-bone/SPHENOID_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist / skull-base neurosurgeon sign-off checklist covering all 20 landmarks and all 6 skull-base foramina/canals.

## 3. Clean-Room & Secondary Reference Compliance
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy app were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & nomenclature ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature, 4-surface `Ala major` classification, and 6-foramina passing structures only; zero textbook scans or plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — skull-base cross-sectional geometry reference only (verify NLM Data License Agreement before commercial use).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.2 The Skull (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull`, **CC BY-NC-SA 4.0**) — strictly facts-only study; **ZERO OpenStax NC-SA illustrations copied or traced**.

## 4. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **20 landmarks** and all **6 skull-base foramina/canals** are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomy specialist / skull-base neurosurgeon in `docs/hq-anatomy-2026-11-23/sphenoid-bone/SPHENOID_MEDICAL_REVIEW_CHECKLIST.md`.
