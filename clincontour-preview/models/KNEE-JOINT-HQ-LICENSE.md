# License & Provenance Notice — Knee Joint HQ Cutaway (`knee-joint-hq.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/skeleton.json` and `public/models/skeleton.bin` for all derivative bone meshes and applying CC BY 4.0 to the combined bilateral model, original Blender 5.3 sculpted cartilage, menisci, ligaments, capsule, fat pad & 5 synovial bursae, and procedural `1024px` hero / `512px` secondary PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Strict Three-License Isolation Guarantee:**
  - **ZERO `CC BY-SA 4.0` Z-Anatomy meshes** (`joints-zanatomy.glb`) are mixed into `knee-joint-hq.glb`.
  - **ZERO `CC BY-SA 2.1 Japan` BodyParts3D 4.3 hi-res muscle packs** (`muscle-*-hi.bin`) are mixed into `knee-joint-hq.glb`.
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/skeleton.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Source (SHA-256 & byte-offsets verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/skeleton.bin` — `8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`
- **Included Clean Bone Source Meshes (8 bilateral osteology parts → 4 pickable derivative structures):**
  - **Distal Femur** (`knee__femur_distalis_condyli` + `__left`):
    - Right femur: `FJ3365` (`FMA24474`, `chunk 13`, `pos=7274368`, `idx=7283008`, `480v / 2,790i [930t]`)
    - Left femur: `FJ3259` (`FMA24475`, `chunk 12`, `pos=5324932`, `idx=5333196`, `459v / 2,652i [884t]`)
  - **Proximal Tibia** (`knee__tibia_proximalis_plateau` + `__left`):
    - Right tibia: `FJ3387` (`FMA24477`, `chunk 13`, `pos=7862636`, `idx=7868648`, `334v / 1,902i [634t]`)
    - Left tibia: `FJ3282` (`FMA24478`, `chunk 12`, `pos=5925084`, `idx=5931044`, `331v / 1,860i [620t]`)
  - **Proximal Fibula** (`knee__fibula_proximalis_caput` + `__left`):
    - Right fibula: `FJ3366` (`FMA24480`, `chunk 13`, `pos=7294168`, `idx=7297084`, `162v / 894i [298t]`)
    - Left fibula: `FJ3260` (`FMA24481`, `chunk 12`, `pos=5343804`, `idx=5346488`, `149v / 834i [278t]`)
  - **Patella** (`knee__patella_facies_articularis` + `__left`):
    - Right patella: `FJ3381` (`FMA24486`, `chunk 13`, `pos=7625992`, `idx=7629160`, `176v / 912i [304t]`)
    - Left patella: `FJ3275` (`FMA24487`, `chunk 12`, `pos=5674932`, `idx=5678120`, `177v / 912i [304t]`)
- **Explicitly Blocked Non-Bone Anomalies in `skeleton.json`:** `FJ1409`/`FJ1409M` (fibularis brevis), `FJ1410`/`FJ1410M` (fibularis longus), `FJ1411`/`FJ1411M` (fibularis tertius), `FJ1423`/`FJ1423M` (iliotibial tract), `FJ1439`/`FJ1439M` (tibialis anterior), and `FJ1440`/`FJ1440M` (tibialis posterior) are strictly blocked from loading.

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because `public/models/skeleton.json` and `public/models/atlas.json` contain **`0` meshes** for knee hyaline articular cartilage, menisci, cruciate/collateral/transverse/patellar ligaments, articular capsule, Hoffa's fat pad, and **`0` synovial bursae** (and `joints-zanatomy.glb` is strictly isolated under `CC BY-SA 4.0` and also contains `0` bursae), the following **16 bilateral structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), tightly calibrated to the 8 real BP3D 4.0 knee bones:
1. `knee__cartilago_articularis_hyalina` (`+ __left`) — Glossy bluish hyaline articular cartilage caps over distal femoral condyles/`Facies patellaris`, tibial plateau facets, and posterior patellar facets.
2. `knee__meniscus_medialis` (`+ __left`) — C-shaped wedge fibrocartilage with peripheral vascularized red zone & inner avascular white rim, fused to deep MCL.
3. `knee__meniscus_lateralis` (`+ __left`) — O-shaped mobile wedge fibrocartilage separated from cord-like LCL.
4. `knee__ligamentum_transversum_genus` (`+ __left`) — Transverse ligament connecting anterior meniscal horns.
5. `knee__ligamentum_cruciatum_anterius` (`+ __left`) — Twisted anteromedial + posterolateral double-bundle ACL (`Area intercondylaris anterior` → medial wall of lateral femoral condyle).
6. `knee__ligamentum_cruciatum_posterius` (`+ __left`) — Thicker anterolateral + posteromedial double-bundle PCL (`Area intercondylaris posterior` → lateral wall of medial femoral condyle).
7. `knee__ligamentum_collaterale_tibiale` (`+ __left`) — Broad flat MCL with superficial tibial band and deep meniscal fusion slip.
8. `knee__ligamentum_collaterale_fibulare` (`+ __left`) — Round cord-like extracapsular LCL from lateral epicondyle to `Caput fibulae`.
9. `knee__ligamentum_patellae` (`+ __left`) — Strong flat patellar ligament from `Apex patellae` to `Tuberositas tibiae`.
10. `knee__capsula_articularis` (`+ __lid`, `+ __left`, `+ __left__lid`) — Articular capsule with removable anterior cutaway lid (`__lid`) exposing menisci & ACL/PCL.
11. `knee__corpus_adiposum_infrapatellare` (`+ __left`) — Lobulated Hoffa's infrapatellar fat pad with `Plicae alares`.
12. `knee__bursa_suprapatellaris` (`+ __left`) — Largest communicating suprapatellar bursa.
13. `knee__bursa_prepatellaris` (`+ __left`) — Subcutaneous prepatellar bursa (non-communicating).
14. `knee__bursa_infrapatellaris_profunda` (`+ __left`) — Deep infrapatellar bursa behind distal `Lig. patellae`.
15. `knee__bursa_anserina` (`+ __left`) — Pes anserinus bursa over anteromedial proximal tibia.
16. `knee__bursa_gastrocnemio_semimembranosa` (`+ __left`) — Posteromedial Baker's cyst bursa (`Bursa subtendinea m. gastrocnemii medialis / m. semimembranosi`).

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations (facts-only cross-reference) were copied, ripped, extracted, traced, or redistributed.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_knee_joint_cutaway_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/joints-and-myology/KNEE_JOINT_MEDICAL_REVIEW_CHECKLIST.md`.
