# Cervical Spine (`Vertebrae cervicales` C1–C7) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing
- **Bundled geometry source:** BodyParts3D / Anatomography 4.0 bundled cervical osteology, intervertebral discs, and vertebral artery spatial context verified directly on disk in `public/models/`:
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - `FJ3176` (`FMA12519`) — **C1 Atlas** (`1,114` raw vertices / `1,514` raw triangles; `8.16 × 1.92 × 4.70 cm`)
    - `FJ3177` (`FMA12520`) — **C2 Axis** (`1,408` raw vertices / `2,028` raw triangles; `5.05 × 4.52 × 4.99 cm`)
    - `FJ3161` (`FMA12521`) — **C3 Third cervical vertebra** (`1,184` raw vertices / `1,766` raw triangles; `5.84 × 2.87 × 4.97 cm`)
    - `FJ3164` (`FMA12522`) — **C4 Fourth cervical vertebra** (`1,288` raw vertices / `2,062` raw triangles; `5.41 × 2.75 × 4.84 cm`)
    - `FJ3167` (`FMA12523`) — **C5 Fifth cervical vertebra** (`1,396` raw vertices / `1,934` raw triangles; `5.80 × 2.42 × 5.47 cm`)
    - `FJ3170` (`FMA12524`) — **C6 Sixth cervical vertebra** (`1,257` raw vertices / `1,928` raw triangles; `6.12 × 2.32 × 6.25 cm`)
    - `FJ3172` (`FMA12525`) — **C7 Seventh cervical vertebra (`Vertebra prominens`)** (`1,162` raw vertices / `1,520` raw triangles; `6.52 × 2.71 × 6.88 cm`)
  - `public/models/body-12.bin` (`4,000,292` bytes, SHA-256 `61a6c8da89bb20df50c575964ac81aa4090eabfc2cb27ad2155aea325f31c6c0`; metadata in `public/models/atlas.json`, chunk `12`):
    - `FJ3202` (`FMA25058`) — **C2–C3 Intervertebral disc** (`996` raw vertices / `1,872` raw triangles)
    - `FJ3213` (`FMA13896`) — **C3–C4 Intervertebral disc** (`582` raw vertices / `728` raw triangles)
    - `FJ3218` (`FMA13897`) — **C4–C5 Intervertebral disc** (`626` raw vertices / `840` raw triangles)
    - `FJ3219` (`FMA13898`) — **C5–C6 Intervertebral disc** (`629` raw vertices / `864` raw triangles)
    - `FJ3220` (`FMA13899`) — **C6–C7 Intervertebral disc** (`850` raw vertices / `834` raw triangles)
    - `FJ3221` (`FMA13900`) — **C7–T1 Intervertebral disc** (`828` raw vertices / `956` raw triangles)
    - *(Note: anatomically there is **zero** intervertebral disc between C1 Atlas and C2 Axis.)*
  - `public/models/body-5.bin` (`4,022,564` bytes, SHA-256 `32a967198ffed45839968228898f3d246c67f86fb26892c3ae270be30e2f1149`; metadata in `public/models/atlas.json`, chunk `5`):
    - `FJ1725` (`FMA3958`) — **Right vertebral artery (`A. vertebralis dextra`)** (`330` raw vertices / `492` raw triangles)
    - `FJ1725M` (`FMA4066`) — **Left vertebral artery (`A. vertebralis sinistra`)** (`329` raw vertices / `494` raw triangles)
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Relicensing Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **No Share-Alike Z-Anatomy Mixing:** Zero `CC BY-SA 4.0` meshes from Z-Anatomy (`https://anatomiaaperta.org/licensing-attribution/`) — including Z-Anatomy cervical ligaments — were imported or mixed into this `CC BY 4.0` cervical spine GLB.

## 2. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_cervical_spine_hq.py`:
- `public/models/cervical-spine-hq.glb` — glTF 2.0 binary combining `61` semantic submeshes (`geometryOrigin: "bodyparts3d_4_0_derivative"`):
  - **53 vertebral osteological landmark submeshes** across all 7 cervical vertebrae (`cervical_c1__*` through `cervical_c7__*`) covering **17 osseous Sapin/TA98 landmarks**: manifold-verified genus-3 shells (`Foramen vertebrale` + bilateral `Foramina transversaria`), edge-refined, Catmull-Clark level-2 subdivided, sculpted with genuine cervical osteological relief under a **mandatory dual pre- AND post-decimation BVH thin-wall thickness safety guard (`>= 1.5 mm`)** protecting C1 `Arcus posterior`, laminae, pedicles, and `Foramen transversarium` bridges, unified welded split-normals within each vertebra (zero shading seams), `1024px` isotropic cortical bone + glossy hyaline articular cartilage + rough periosteal enthesis PBR (zero diagonal striping), and `24`-ray Fibonacci-hemisphere BVH vertex AO (`COLOR_0`).
  - **6 wedge-shaped fibrocartilage intervertebral disc submeshes** (`cervical_disc_c2_c3__disci_intervertebrales_cervicales` through `cervical_disc_c7_t1__disci_intervertebrales_cervicales`, landmark #18): manifold-repaired (resolving 2 raw BP3D non-manifold edges on `FJ3220`/`FJ3221`), subtly contoured for physiological anterior lordotic thickening, shaded with a `1024px` concentric **`Anulus fibrosus`** fibrocartilage PBR shader.
  - **2 toggleable bilateral `A. vertebralis` spatial context overlays** (`cervical_artery_R__arteria_vertebralis` `FJ1725` and `cervical_artery_L__arteria_vertebralis` `FJ1725M`, tagged `spatialRole: "neurovascular_context_overlay"`): Catmull-Clark level-2 smoothed to demonstrate the authentic V2 course entering C6 `Foramen transversarium` (skipping C7) and looping horizontally across C1 `Sulcus arteriae vertebralis` (V3) toward `Foramen magnum` (V4).
- `public/models/cervical-spine-hq.json` — structured 18-landmark manifest, per-vertebra pre- & post-decimation BVH wall-thickness audit, disc & arterial provenance tables, surface-snapped pin coordinates/normals, SHA-256 lock, and medical review gate metadata.
- `assets/blender/cervical-spine-hq-v1.blend` — reproducible Blender 5.3 source project with packed `1024px` procedural textures.
- `docs/hq-anatomy-2026-11-23/cervical-spine/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/cervical-spine/CERVICAL_SPINE_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist / spine neurosurgeon sign-off checklist covering all 18 landmarks, vertebral artery trajectory, nerve exit rule, and normal variations.

## 3. Clean-Room, Secondary Reference Compliance & Upstream Source Gaps
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy app were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & nomenclature ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature, atypical/typical cervical classification, and biomechanics only; zero textbook scans or plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — cervical lordosis, facet inclination (`~45°`), and `A. vertebralis` V2/V3 spatial verification only (verify NLM Data License Agreement before commercial use).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.3 The Vertebral Column (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column`, **CC BY-NC-SA 4.0**) — strictly facts-only study; **ZERO OpenStax NC-SA illustrations copied or traced**.
- **Honest Upstream Source Gaps (`BodyParts3D 4.0`):** `0` bundled CC BY 4.0 meshes exist for craniovertebral/cervical ligaments (`Lig. transversum atlantis`, `Ligg. alaria`, `Lig. apicis dentis`, `Membrana tectoria`, `Lig. nuchae`, `Ligg. flava`), cervical `Medulla spinalis`, `Radices nervorum spinalium` (C1–C8), or `V. vertebralis`; these are honestly disclosed in the coupled lesson as unmapped textual relations rather than fabricated or imported from CC BY-SA sources.

## 4. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **18 cervical landmarks** and bilateral `A. vertebralis` spatial context overlays are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomy specialist / spine neurosurgeon in `docs/hq-anatomy-2026-11-23/cervical-spine/CERVICAL_SPINE_MEDICAL_REVIEW_CHECKLIST.md`.
