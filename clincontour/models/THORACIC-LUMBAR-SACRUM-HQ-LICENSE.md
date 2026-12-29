# Thoracic Spine (`Th1–Th12`), Lumbar Spine (`L1–L5`), Sacrum (`Os sacrum`) & Clean-Room Coccyx (`Os coccygis`) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing (Pure CC BY 4.0 + Honest Original Sculpt Provenance)
- **Bundled BodyParts3D / Anatomography 4.0 geometry verified directly on disk in `public/models/`:**
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - **12 Thoracic Vertebrae (`Vertebrae thoracicae`, Th1–Th12):**
      - `FJ3158` (`FMA9165`) — Th1 First thoracic vertebra (`915` raw verts / `1,398` tris)
      - `FJ3160` (`FMA9187`) — Th2 Second thoracic vertebra (`965` raw verts / `1,570` tris)
      - `FJ3163` (`FMA9209`) — Th3 Third thoracic vertebra (`997` raw verts / `1,696` tris)
      - `FJ3166` (`FMA9248`) — Th4 Fourth thoracic vertebra (`1,004` raw verts / `1,684` tris)
      - `FJ3169` (`FMA9922`) — Th5 Fifth thoracic vertebra (`1,089` raw verts / `1,832` tris)
      - `FJ3171` (`FMA9945`) — Th6 Sixth thoracic vertebra (`1,127` raw verts / `1,830` tris)
      - `FJ3173` (`FMA9968`) — Th7 Seventh thoracic vertebra (`1,223` raw verts / `2,094` tris)
      - `FJ3174` (`FMA9991`) — Th8 Eighth thoracic vertebra (`1,195` raw verts / `2,048` tris)
      - `FJ3175` (`FMA10014`) — Th9 Ninth thoracic vertebra (`1,153` raw verts / `2,040` tris)
      - `FJ3154` (`FMA10037`) — Th10 Tenth thoracic vertebra (`1,251` raw verts / `2,160` tris)
      - `FJ3155` (`FMA10059`) — Th11 Eleventh thoracic vertebra (`1,238` raw verts / `2,006` tris)
      - `FJ3156` (`FMA10081`) — Th12 Twelfth thoracic vertebra (`1,228` raw verts / `2,062` tris)
    - **5 Lumbar Vertebrae (`Vertebrae lumbales`, L1–L5):**
      - `FJ3157` (`FMA13072`) — L1 First lumbar vertebra (`1,391` raw verts / `2,404` tris)
      - `FJ3159` (`FMA13073`) — L2 Second lumbar vertebra (`1,493` raw verts / `2,492` tris)
      - `FJ3162` (`FMA13074`) — L3 Third lumbar vertebra (`1,420` raw verts / `2,454` tris)
      - `FJ3165` (`FMA13075`) — L4 Fourth lumbar vertebra (`1,503` raw verts / `2,630` tris)
      - `FJ3168` (`FMA13076`) — L5 Fifth lumbar vertebra (`1,469` raw verts / `2,640` tris)
    - **Sacrum (`Os sacrum`, S1–S5):**
      - `FJ3393` (`FMA16202`) — Os sacrum (`2,771` raw verts / `5,058` tris; `11.78 × 14.44 × 8.87 cm`; `y_min = 0.8609 m`)
  - `public/models/body-12.bin` (`4,000,292` bytes, SHA-256 `61a6c8da89bb20df50c575964ac81aa4090eabfc2cb27ad2155aea325f31c6c0`; metadata in `public/models/atlas.json`, chunk `12`):
    - **17 Thoracic & Lumbar Intervertebral Discs (`Disci intervertebrales`, Th1–S1):**
      - `FJ3222` (`FMA10458`, Th1–Th2), `FJ3223` (`FMA13495`, Th2–Th3), `FJ3224` (`FMA13500`, Th3–Th4), `FJ3203` (`FMA13501`, Th4–Th5), `FJ3204` (`FMA13502`, Th5–Th6), `FJ3205` (`FMA13503`, Th6–Th7), `FJ3206` (`FMA13504`, Th7–Th8), `FJ3207` (`FMA13505`, Th8–Th9), `FJ3208` (`FMA13506`, Th9–Th10), `FJ3209` (`FMA13507`, Th10–Th11), `FJ3210` (`FMA13508`, Th11–Th12), `FJ3211` (`FMA10446`, Th12–L1), `FJ3212` (`FMA16033`, L1–L2), `FJ3214` (`FMA16034`, L2–L3), `FJ3215` (`FMA16035`, L3–L4), `FJ3216` (`FMA16036`, L4–L5), `FJ3217` (`FMA16037`, L5–S1).
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Relicensing Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **Zero Share-Alike Z-Anatomy Mixing:** Zero `CC BY-SA 4.0` meshes from Z-Anatomy (`https://anatomiaaperta.org/licensing-attribution/`) — including Z-Anatomy coccyx, spinal ligaments, or cauda equina meshes — were imported or mixed into this `CC BY 4.0` GLB.

## 2. Honest Original Blender 5.3 Clean-Room Sculpt Disclosure (`geometryOrigin: "original_blender_53_hq_sculpt"`, `sourceId: null`)
Direct disk inspection of `public/models/skeleton.json` (`296` parts) and `public/models/atlas.json` (`2,234` parts) confirmed **`0` skeletal meshes for `Os coccygis`** (the only 9 `"coccyg"` entries are pelvic-floor muscles: `M. coccygeus`, `M. iliococcygeus`, `M. pubococcygeus`) and **`0` standalone meshes for `Medulla spinalis`, `Cauda equina`, or disc sagittal cross-sections**. Rather than importing incompatible `CC BY-SA` meshes or misattributing provenance, the following meshes are authored cleanly as **original Blender 5.3 geometry** owned under ClinContour's clean-room CC BY 4.0 release and explicitly flagged `geometryOrigin: "original_blender_53_hq_sculpt"`, `sourceId: null` in `public/models/thoracic-lumbar-sacrum-hq.json`:
1. **`tls_coccyx__os_coccygis_cornua`** — Clean-room 4-segment `Os coccygis` (`Co1–Co4` with `Basis`, `Apex`, and bilateral upward-projecting `Cornua coccygea`) anchored directly to the measured inferior `Apex ossis sacri` of `FJ3393` (`y_min = 0.8609 m`).
2. **`tls_disc_cutaway__anulus_fibrosus` & `tls_disc_cutaway__nucleus_pulposus`** — Toggleable sagittal cutaway on the `L4–L5` intervertebral disc revealing concentric `Anulus fibrosus` collagen lamellae and the hydrated eccentric `Nucleus pulposus` core.
3. **4 Toggleable X-Ray Spinal Canal & Neuroanesthesia Guides (`spatialRole: "clinical_xray_guide"`):**
   - `tls_guide__canalis_medulla_conus` (`Medulla spinalis` + tapering `Conus medullaris` terminating accurately at `L1–L2`)
   - `tls_guide__cauda_equina` (`Cauda equina` nerve rootlets & `Filum terminale` descending `L2–S5`)
   - `tls_guide__lumbar_puncture_l3_l4` (safe midline `L3–L4` lumbar puncture needle trajectory below `Conus medullaris`, aligned above Tuffier's `L4` crest line)
   - `tls_guide__caudal_anesthesia_hiatus` (caudal epidural block needle trajectory entering through `Hiatus sacralis` between `Cornua sacralia`)

## 3. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_thoracic_lumbar_sacrum_hq.py`:
- `public/models/thoracic-lumbar-sacrum-hq.glb` — glTF 2.0 binary combining `154` semantic submeshes (`130` BP3D bone landmark submeshes across `Th1–Th12`, `L1–L5`, and `Os sacrum` + `1` clean-room `Os coccygis` + `17` manifold-repaired `body-12.bin` discs + `2` sagittal disc cutaway meshes + `4` X-Ray clinical guides), sculpted under a **mandatory dual pre- AND post-decimation KDTree + 1-ring smoothed BVH thin-bone safety guard (`>= 1.6 mm`)** across vertebral laminae, pedicles, costal transverse processes, and sacral foramina septa, shaded with `1024px` isotropic PBR textures (zero diagonal waves) and `24`-ray Fibonacci-hemisphere BVH vertex AO (`COLOR_0`).
- `public/models/thoracic-lumbar-sacrum-hq.json` — structured `24`-landmark manifest (`version: "1.0.0"`), cryptographic SHA-256 locks, per-bone dual KDTree+BVH wall-thickness audit, honest `original_blender_53_hq_sculpt` provenance flags, surface-snapped 3D pins, and medical review gate metadata.
- `assets/blender/thoracic-lumbar-sacrum-hq-v1.blend` — reproducible Blender 5.3 source project with packed `1024px` procedural textures.
- `docs/hq-anatomy-2026-11-23/thoracic-lumbar-sacrum/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/thoracic-lumbar-sacrum/THORACIC_LUMBAR_SACRUM_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist / spine orthopedic or neurosurgeon sign-off checklist covering all 24 landmarks, atypical thoracic rib rules, regional differentiation, lumbar puncture / caudal anesthesia safety, and normal anatomical variations.

## 4. Clean-Room & Secondary Reference Compliance
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy app were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & nomenclature ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature, regional differentiation, atypical thoracic rib facet rules, and clinical correlations only; zero textbook scans or plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — thoracic kyphosis vs lumbar lordosis proportions, facet orientation shift, `Conus medullaris` level, and coccygeal taper verification only (verify NLM Data License Agreement before commercial distribution).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.3 The Vertebral Column (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column`, **CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)**) — strictly facts-only cross-reference; **ZERO OpenStax illustrations copied or traced**.

## 5. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **24 thoracic, lumbar, sacral, and coccygeal landmarks**, the `L4–L5` sagittal disc cutaway, and the 4 X-Ray spinal canal / puncture guides are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomist / spine orthopedic or neurosurgeon in `docs/hq-anatomy-2026-11-23/thoracic-lumbar-sacrum/THORACIC_LUMBAR_SACRUM_MEDICAL_REVIEW_CHECKLIST.md`.
