# License & Provenance Notice — Shoulder & Arm HQ Myology + 3D `Origo`/`Insertio` (`shoulder-myology-hq.glb`)

## Strictly Isolated License (`CC BY-SA 2.1 Japan`) & ShareAlike Notice
- **License:** Creative Commons Attribution-ShareAlike 2.1 Japan (**CC BY-SA 2.1 Japan**).
- **License URL:** https://creativecommons.org/licenses/by-sa/2.1/jp/
- **Legal Code:** https://creativecommons.org/licenses/by-sa/2.1/jp/legalcode
- **DBCLS Source Terms:** https://lifesciencedb.jp/bp3d/info_en/license/index.html
- **Mandatory ShareAlike Clause:** Because `public/models/shoulder-myology-hq.glb`, `public/models/shoulder-myology-hq.json`, `assets/blender/shoulder-myology-hq-v1.blend`, and `docs/hq-anatomy-2026-11-23/joints-and-myology/BLENDER_QA_MYOLOGY/*.png` adapt BodyParts3D / Anatomography 4.3 meshes distributed under **CC BY-SA 2.1 Japan**, the entire combined 3D derivative assembly (including the bundled clean-room Blender 5.3 sculpted auxiliary soft-tissue structures, bone-conformal 3D `Origo`/`Insertio` attachment pads under `origo_insertio_root`, and procedural `1024px` striated myotendinous PBR textures) is distributed strictly under **CC BY-SA 2.1 Japan**. Retain DBCLS attribution, source revision links, modification notices, and this ShareAlike license when redistributing or adapting the 3D assets. These geometry notices do not relicense independent application source code.
- **CRITICAL LICENSE FIREWALL:** **ZERO** BodyParts3D 4.0 (`atlas.json`, `skeleton.bin`, `body-*.bin`, `muscle-study.bin`) and **ZERO** Z-Anatomy (`joints-zanatomy.glb`, `CC BY-SA 4.0`) meshes are loaded, referenced, or mixed into this asset. All co-registered skeletal context (`Scapula`, `Clavicula`, `Humerus`) comes exclusively from the same BodyParts3D 4.3 `CC BY-SA 2.1 Japan` hi-res packs.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_3_derivative"`)
- **Upstream Dataset:** BodyParts3D / Anatomography 4.3 (full resolution), Copyright © Database Center for Life Science (**DBCLS**), Japan.
- **Pinned Upstream Mirror:** https://github.com/olivercase/body_parts_3d_api/tree/fd527e6f4daf732fd814314d9257df5877b844bc
- **Metadata & Source Lock:** `public/models/muscle-hi.json` and `public/models/muscle-hi-source-lock.json`.
- **All 4 Verified BP3D 4.3 Binary Packs (SHA-256 & byte length verified on disk and at Blender build runtime):**
  1. `public/models/muscle-deltoid-hi.bin` — `1,675,388` bytes, SHA-256 `ce7594678c3ee1143444eee485d8c0d88f8ccdc748c9982c1bdd569c0d699261`
  2. `public/models/muscle-rotator-cuff-hi.bin` — `1,633,840` bytes, SHA-256 `22f1db0bef90078d18e5efa5b39d13a96f4c0d8ffc78e4d7c576e4027941c67f`
  3. `public/models/muscle-biceps-brachii-hi.bin` — `1,488,840` bytes, SHA-256 `37ee88842fb1e1e844d333f7c52fc8af24aa0cdd8284f4ae40ce6cbc0ddd708e`
  4. `public/models/muscle-triceps-brachii-hi.bin` — `1,552,852` bytes, SHA-256 `a9b3227e851d1d34edbb4064228bd0cb473bd8c9c1a426fdfa71457c2d798ada`

### Included Verified BP3D 4.3 Source Mesh IDs (30 unique bilateral parts → 15 derivative structures)
- **Deltoid (`muscle-deltoid-hi.bin`, 6 muscle parts → 3 bilateral structures):**
  - Clavicular part of Deltoid: `FJ1468` (`FMA34680`, Right, `2,592v/2,206t`) & `FJ1468M` (`FMA34681`, Left, `2,604v/2,206t`) → `m-deltoideus-pars-clavicularis`
  - Acromial part of Deltoid: `FJ1467` (`FMA34682`, Right, `916v/1,300t`) & `FJ1467M` (`FMA34683`, Left, `918v/1,300t`) → `m-deltoideus-pars-acromialis`
  - Spinal part of Deltoid: `FJ1513` (`FMA34684`, Right, `1,665v/1,900t`) & `FJ1513M` (`FMA34685`, Left, `1,678v/1,900t`) → `m-deltoideus-pars-spinalis`
- **Rotator Cuff (`muscle-rotator-cuff-hi.bin`, 8 muscle parts → 4 bilateral structures):**
  - Supraspinatus: `FJ1506` (`FMA32544`, Right, `843v/878t`) & `FJ1506M` (`FMA32545`, Left, `842v/878t`) → `m-supraspinatus`
  - Infraspinatus: `FJ1500` (`FMA32547`, Right, `743v/866t`) & `FJ1500M` (`FMA32548`, Left, `738v/866t`) → `m-infraspinatus`
  - Teres minor: `FJ1508` (`FMA32553`, Right, `392v/506t`) & `FJ1508M` (`FMA32554`, Left, `391v/506t`) → `m-teres-minor`
  - Subscapularis: `FJ1504` (`FMA13414`, Right, `2,775v/2,092t`) & `FJ1504M` (`FMA13415`, Left, `2,759v/2,092t`) → `m-subscapularis`
- **Anterior Arm — Biceps Brachii (`muscle-biceps-brachii-hi.bin`, 4 muscle parts → 2 bilateral structures):**
  - Long head of Biceps brachii: `FJ1478` (`FMA37686`, Right, `1,053v/1,426t`) & `FJ1478M` (`FMA37687`, Left, `1,039v/1,426t`) → `m-biceps-brachii-caput-longum`
  - Short head of Biceps brachii: `FJ1512` (`FMA37684`, Right, `1,739v/1,856t`) & `FJ1512M` (`FMA37685`, Left, `1,743v/1,856t`) → `m-biceps-brachii-caput-breve`
- **Posterior Arm — Triceps Brachii (`muscle-triceps-brachii-hi.bin`, 6 muscle parts → 3 bilateral structures):**
  - Long head of Triceps brachii: `FJ1479` (`FMA37699`, Right, `1,105v/1,588t`) & `FJ1479M` (`FMA37700`, Left, `1,109v/1,588t`) → `m-triceps-brachii-caput-longum`
  - Lateral head of Triceps brachii: `FJ1477` (`FMA37697`, Right, `1,678v/2,606t`) & `FJ1477M` (`FMA37698`, Left, `1,676v/2,606t`) → `m-triceps-brachii-caput-laterale`
  - Medial head of Triceps brachii: `FJ1480` (`FMA37695`, Right, `620v/832t`) & `FJ1480M` (`FMA37696`, Left, `617v/832t`) → `m-triceps-brachii-caput-mediale`
- **Co-Registered BP3D 4.3 Skeletal Context (`muscle-deltoid-hi.bin`, 6 bone parts → 3 bilateral structures):**
  - Scapula: `FJ3384` (`FMA13395`, Right, `13,118v/26,172t`) & `FJ3279` (`FMA13396`, Left, `14,068v/28,106t`) → `scapula-context`
  - Clavicle: `FJ3362` (`FMA13322`, Right, `583v/1,146t`) & `FJ3237` (`FMA13323`, Left, `602v/1,176t`) → `clavicula-context`
  - Humerus: `FJ3368` (`FMA23130`, Right, `2,233v/3,784t`) & `FJ3262` (`FMA23131`, Left, `2,073v/3,844t`) → `humerus-context`

## Explicit Provenance Separation — Clean-Room Blender 5.3 Auxiliary Sculpts & `Origo`/`Insertio` Pads
Because `public/models/muscle-hi.json` contains **`0` meshes** for synovial bursae, the glenoid labrum, coracoacromial arch, intertubercular tendon sheath, transverse humeral ligament, or bone attachment footprints, the following geometry was authored clean-room in **Blender 5.3** (`scripts/blender/build_shoulder_myology_hq.py`) calibrated strictly to the co-registered BP3D 4.3 bones and muscles above, and distributed under **CC BY-SA 2.1 Japan** as part of this combined GLB:
1. **`geometryOrigin: "original_blender_53_anatomical_sculpt"` (`sourceIds: []`, `conceptId: null`, 3 pickable bilateral structures):**
   - `bursa-subacromialis-subdeltoidea` (`myo__<side>__bursa_subacromialis_subdeltoidea`) — translucent fluid cushion gliding under `Acromion`/`Lig. coracoacromiale`/`M. deltoideus` above `M. supraspinatus`.
   - `labrum-glenoidale-lig-coracoacromiale` (`myo__<side>__labrum_glenoidale_lig_coracoacromiale`) — pear-shaped fibrocartilaginous `Labrum glenoidale` seated on the `Cavitas glenoidalis` rim + triangular fibrous `Ligamentum coracoacromiale` arch.
   - `vagina-synovialis-intertubercularis` (`myo__<side>__vagina_synovialis_intertubercularis`) — tubular synovial sheath surrounding the long-head biceps tendon in `Sulcus intertubercularis` + fibrous `Ligamentum transversum humeri`.
2. **Bone-Anchored 3D `Origo` (Red `#d94848`) / `Insertio` (Cyan `#28b8c9`) Overlays (`origo_insertio_root`):**
   - 18 distinct bone-conformal attachment pads per side (`12 Origo` + `6 Insertio`, offset `+0.28 mm` proud of the BP3D 4.3 bone cortex, exported at default-hidden scale `1e-5` for zero raycast regression until toggled to `1.0`).

## Technical Modifications Summary (Blender 5.3)
- Topology cleanup (weld, degenerate dissolution, hole fill, outward normal orientation), Catmull-Clark refinement, and double pre+post-decimation KDTree + 1-ring smoothed BVH wall-thickness guard (`>= 1.6 mm`).
- Baked `1024px` procedural striated anisotropic muscle-belly-to-pearlescent-tendon PBR maps, isotropic cortical bone PBR, translucent serous bursa PBR, and fibrocartilage/ligament PBR + 24-ray BVH vertex ambient occlusion (`COLOR_0`).

## Clean-Room Declaration & Medical Review Status
- **Clean-Room Guarantee:** 0% proprietary assets, meshes, shaders, textures, screenshots, or illustrations from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` were copied, extracted, traced, or redistributed.
- **Medical Review Gate:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_shoulder_myology_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/joints-and-myology/SHOULDER_MYOLOGY_MEDICAL_REVIEW_CHECKLIST.md`.
