# Viscerocranium & Mandible (`Viscerocranium et Mandibula`) HQ 3D Module — Source Provenance & License Notice

## 1. Upstream Source & Bundle Licensing (Pure `CC BY 4.0` — Zero Z-Anatomy `CC BY-SA 4.0` Mixing)
- **Bundled craniofacial skeletal & dental geometry source:** BodyParts3D / Anatomography 4.0 verified directly on disk across 5 cryptographic `CC BY 4.0` binary bundles in `public/models/`:
  - `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`, declared bundle license: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**):
    - **10 Viscerocranial Bones (`skeletal`):**
      - `FJ3289` (`FMA52748`) — **Mandible (`Mandibula`)** (`1,207` raw vertices / `2,348` raw triangles)
      - `FJ3375` (`FMA53649`) — **Right maxilla (`Maxilla dextra`)** (`2,591` raw vertices / `3,660` raw triangles; includes removable anterolateral sinus window `*__lid`)
      - `FJ3269` (`FMA53650`) — **Left maxilla (`Maxilla sinistra`)** (`2,678` raw vertices / `3,598` raw triangles)
      - `FJ3392` (`FMA52892`) — **Right zygomatic bone (`Os zygomaticum dextrum`)** (`717` raw vertices / `1,146` raw triangles)
      - `FJ3287` (`FMA52893`) — **Left zygomatic bone (`Os zygomaticum sinistrum`)** (`721` raw vertices / `1,056` raw triangles)
      - `FJ3379` (`FMA53655`) — **Right palatine bone (`Os palatinum dextrum`)** (`994` raw vertices / `1,486` raw triangles)
      - `FJ3273` (`FMA53656`) — **Left palatine bone (`Os palatinum sinistrum`)** (`986` raw vertices / `1,606` raw triangles)
      - `FJ3378` (`FMA53647`) — **Right nasal bone (`Os nasale dextrum`)** (`253` raw vertices / `392` raw triangles)
      - `FJ3272` (`FMA53648`) — **Left nasal bone (`Os nasale sinistrum`)** (`236` raw vertices / `388` raw triangles)
      - `FJ3395` (`FMA9710`) — **Vomer (`Vomer`)** (`820` raw vertices / `1,586` raw triangles)
  - `public/models/body-10.bin` (`4,046,108` bytes, SHA-256 `4a959d998acd35cf88518a0f2f8ab99b42d9f69c7ce0d6a814df315eeac807ac`):
    - **1 Strictly Deduplicated Hyoid Bone (`skeletal`):**
      - `FJ2772` (`FMA52749`) — **Hyoid bone (`Os hyoideum`)** (`604` raw vertices / `1,036` raw triangles).
      - **Mandatory Deduplication Disclosure:** `FJ3201` (`FMA52749` in `body-12.bin` / `skeleton.bin`) is a byte-identical duplicate of `FJ2772` and is explicitly excluded (`FORBIDDEN_DUPLICATE_IDS = ("FJ3201",)`).
  - `public/models/body-12.bin` (`4,000,292` bytes, SHA-256 `61a6c8da89bb20df50c575964ac81aa4090eabfc2cb27ad2155aea325f31c6c0`) and `public/models/body-13.bin` (`4,004,548` bytes, SHA-256 `4c51b6be85d5b705d2b52b79b9ad1cdae0b65ad03c9402a2f2673c7633fd94f3`):
    - **4 Misclassified Viscerocranial Bones Explicitly Recovered from `atlas.json` (absent from `skeleton.bin`!):**
      - `FJ3371` (`FMA53645`, `system: "sensory"`, `chunk: 13`) — **Right lacrimal bone (`Os lacrimale dextrum`)** (`378` raw vertices / `658` raw triangles)
      - `FJ3265` (`FMA53646`, `system: "sensory"`, `chunk: 12`) — **Left lacrimal bone (`Os lacrimale sinistrum`)** (`347` raw vertices / `604` raw triangles)
      - `FJ3369` (`FMA54737`, `system: "respiratory"`, `chunk: 13`) — **Right inferior nasal concha (`Concha nasalis inferior dextra`)** (`530` raw vertices / `636` raw triangles)
      - `FJ3263` (`FMA54738`, `system: "respiratory"`, `chunk: 12`) — **Left inferior nasal concha (`Concha nasalis inferior sinistra`)** (`435` raw vertices / `662` raw triangles)
  - `public/models/body-0.bin` (`4,019,496` bytes, SHA-256 `b33b2b5aac20f35fbf6871f916607bf3c4d386321c8c0fdadcca6b5d24e3641e`):
    - **28 Permanent Adult Teeth (`FJ1254`–`FJ1281`, `29,558` raw triangles combined; 7 teeth/quadrant — central/lateral incisors, canines, 1st/2nd premolars, 1st/2nd molars):**
      - Upper arch (`14` teeth): `FJ1261`–`FJ1267` (Left upper) + `FJ1275`–`FJ1281` (Right upper)
      - Lower arch (`14` teeth): `FJ1254`–`FJ1260` (Left lower) + `FJ1268`–`FJ1274` (Right lower)
      - **Honest Dentition Gap Disclosure:** TARO BodyParts3D 4.0 contains **`0`** third molars / wisdom teeth (`Dentes serotini`).
  - **Read-Only Spatial Alignment Anchors (verified on disk, NEVER copied into the exported GLB):**
    - `FJ3394` (`FMA52736`, Sphenoid bone) & `FJ3199` (`FMA52740`, Ethmoid) in `skeleton.bin` (anchoring `Fossa pterygopalatina`, `Foramen rotundum`, `Canalis pterygoideus`, and nasal cavity boundaries); `FJ2765`–`FJ2768` (`FMA59802`–`59805`, Sublingual & submandibular glands) in `body-10.bin` (anchoring `Fovea sublingualis` & `Fovea submandibularis`).
- **Primary bundle license:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) (per `public/models/skeleton.json` & Kevin Mattheus Moerman BodyParts3D 4.0 packaging: `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`).
- **Mandatory Upstream DBCLS Commercial Audit Note:** Upstream **DBCLS BodyParts3D / Anatomography** (Copyright © 2008 Database Center for Life Science, DBCLS — `https://lifesciencedb.jp/bp3d/info_en/license/index.html`) originally publishes its anatomical dataset under **[CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/)**. Before any commercial monetization, paid redistribution, or closed-source resale of derivative 3D assets, legal counsel MUST verify the upstream DBCLS -> CC BY 4.0 relicensing chain or honor `CC BY-SA 2.1 Japan` Share-Alike obligations at the 3D asset layer.
- **Strict Z-Anatomy Share-Alike Isolation:** ZERO `CC BY-SA 4.0` meshes from Z-Anatomy (`joints-zanatomy.glb` TMJ `Discus articularis`, capsule, or ligaments — `https://anatomiaaperta.org/licensing-attribution/`) are imported or mixed into this pure `CC BY 4.0` GLB.

## 2. Derivative & Original Blender 5.3 Files Covered
All files below are reproducible from `scripts/blender/build_viscerocranium_hq.py`:
- `public/models/viscerocranium-mandibula-hq.glb` — glTF 2.0 binary combining:
  - **15 Viscerocranial Bones (`geometryOrigin: "bodyparts3d_4_0_derivative"`):** All 6 paired facial bones (`Maxilla`, `Os palatinum`, `Os zygomaticum`, `Os nasale`, `Os lacrimale`, `Concha nasalis inferior`) + 3 unpaired bones (`Mandibula`, `Vomer`, deduplicated `Os hyoideum` `FJ2772`) partitioned across **all 18 mandatory Sapin/TA98 landmarks**, including a removable right anterolateral maxillary sinus osteotomy lid (`viscero_bone_maxilla_R__sinus_maxillaris_hiatus__lid`), glossy hyaline articular cap on `Caput mandibulae`, sculpted `Lingula mandibulae`, `Foramen mentale`, `Foramen infraorbitale`, `Linea mylohyoidea`, and **dual pre-/post-decimation KDTree + 1-ring smoothed BVH thin-plate safety guard (`>= 1.2 mm`)** protecting `Vomer`, `Os lacrimale`, `Os palatinum`, `Concha nasalis inferior`, and `Sinus maxillaris` walls, with `1024px` isotropic PBR maps and `24`-ray BVH vertex AO (`COLOR_0`).
  - **28 Permanent Teeth (`geometryOrigin: "bodyparts3d_4_0_derivative"`):** Toggleable upper (`viscero_teeth__upper_arch`) and lower (`viscero_teeth__lower_arch`) glossy dental-enamel arches (`FJ1254`–`FJ1281`).
  - **Clean-Room Original Blender 5.3 Auxiliary Geometry (`geometryOrigin: "original_blender_53_hq_sculpt"`, `sourceId: null`):**
    - **Internal Mucosal Pyramidal `Sinus maxillaris` & `Hiatus maxillaris`** (`viscero_sinus__sinus_maxillaris_hiatus`) lined with rosy-terracotta respiratory mucosa PBR, revealing the high medial ostium into `Meatus nasi medius` and proximity to upper molar roots.
    - **9 Color-Coded X-Ray 3D Conductors (`viscero_guide__*`):** All **5 classic Sapin `Fossa pterygopalatina` communications** (`Foramen rotundum`, `Canalis pterygoideus`, `Fissura orbitalis inferior`, `Foramen sphenopalatinum`, `Canalis palatinus major`) PLUS `Canalis infraorbitalis` [V2], `Canalis incisivus` [V2], `Canalis nasolacrimalis`, and intraosseous `Canalis mandibulae` [V3].
- `public/models/viscerocranium-mandibula-hq.json` — structured 18-landmark manifest, 15-bone dual pre/post-decimation BVH audit, 28-tooth inventory (`thirdMolarCount: 0`), 9 X-Ray conductor & maxillary sinus cutaway records, surface-snapped 3D pins, deduplication/recovery audit, SHA-256 locks, and medical review gate metadata.
- `assets/blender/viscerocranium-mandibula-hq-v1.blend` — reproducible Blender 5.3 source project with packed `1024px` procedural PBR textures.
- `docs/hq-anatomy-2026-11-23/viscerocranium-mandibula/REF_DOSSIER.md` — 5-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/viscerocranium-mandibula/VISCEROCRANIUM_MEDICAL_REVIEW_CHECKLIST.md` — independent anatomist & maxillofacial surgeon sign-off checklist covering all 18 landmarks, all 5 PPF communications, dental blocks, TMJ condyle, and normal anatomical variations.

## 3. Clean-Room Compliance & Honest Upstream Source Gaps
- **Zero proprietary extraction:** `0%` proprietary meshes, APK resources, textures, shaders, screenshots, or quiz banks from Anatomy Learning or any commercial atlas were copied, extracted, or redistributed.
- **Secondary educational cross-references (facts & terminology ONLY):**
  - M. R. Sapin *Normal Human Anatomy* & Terminologia Anatomica (`TA98`) — nomenclature, 5 `Fossa pterygopalatina` communications, and clinical correlations only; zero textbook plates reproduced.
  - NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html`) — sinus wall, molar root proximity, PPF slit, and mandibular canal spatial verification only (verify NLM Data License Agreement before commercial use).
  - OpenStax *Anatomy and Physiology 2e* Ch. 7.2 The Skull (`https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull`, **CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)**) — strictly facts-only cross-reference; **ZERO OpenStax illustrations copied or traced**.
- **Honest Upstream Source Gaps (`BodyParts3D 4.0`):** `atlas.json` contains **`0`** meshes for the 4 muscles of mastication (`M. masseter`, `M. temporalis`, `M. pterygoideus medialis/lateralis`), `CN V2`/`V3`/`VII`, `A. maxillaris`, `Ganglion pterygopalatinum`, third molars (`Dentes serotini`), or CC BY 4.0 TMJ `Discus articularis`; these are honestly flagged as `unmapped` in the coupled Sapin lesson while internal sinus mucosa and 9 neurovascular/lacrimal canal trajectories are authored cleanly as original Blender 5.3 geometry (`original_blender_53_hq_sculpt`, `sourceId: null`).

## 4. Mandatory Medical Verification Gate
- **Current status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All **18 Viscerocranium & Mandible landmarks**, mucosal maxillary sinus cutaway, and 9 X-Ray conductors are provisional educational annotations and MUST NOT be used for automated examination grading until signed off by an independent anatomist / maxillofacial surgeon in `docs/hq-anatomy-2026-11-23/viscerocranium-mandibula/VISCEROCRANIUM_MEDICAL_REVIEW_CHECKLIST.md`.
