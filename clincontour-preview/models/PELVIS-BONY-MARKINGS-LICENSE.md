# Pelvis & Os Coxae Bony Markings 3D Module — Source Provenance & License Notice

## Upstream Source & License
- **Upstream geometry:** BodyParts3D 4.0 / Human Atlas (Database Center for Life Science — DBCLS), bundled in `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`).
- **Specific verified upstream meshes unpacked (bilateral separate hip bones + articulated sacrum context; no side fabricated by mirroring):**
  - `FJ3152` (`FMA16586`) — **Right hip bone (`Os coxae dextrum`)**: `1,036` raw vertices (`949` welded), `5,694` indices (`1,898` triangles), genus `1` (`Foramen obturatum`).
  - `FJ3288` (`FMA16587`) — **Left hip bone (`Os coxae sinistrum`)**: `986` raw vertices (`904` welded), `5,424` indices (`1,808` triangles), genus `1` (`Foramen obturatum`).
  - `FJ3393` (`FMA16202`) — **Sacrum (`Os sacrum`, optional pelvic-ring context)**: `2,771` raw vertices (`2,515` welded), `15,174` indices (`5,058` triangles).
- **Bundled License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) as declared in `public/models/skeleton.json`.
- **Mandatory Upstream Relicensing Audit Disclosure:** Upstream DBCLS BodyParts3D originally publishes under [CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/) (`https://lifesciencedb.jp/bp3d/info_en/license/index.html`, checked `2026-11-23`). Before any commercial monetization or closed redistribution, confirm the upstream relicensing chain from DBCLS `CC BY-SA 2.1 JP` to the bundled `CC BY 4.0` notice. No `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this asset.

## Derivative Files & Summary of Changes
The following derivative assets are authored reproducibly in Blender 5.3 via `scripts/blender/build_pelvis_hq_landmarks.py` from `FJ3152`, `FJ3288`, and `FJ3393`:
- `public/models/pelvis-bony-markings.glb` — glTF 2.0 binary: watertight manifold weld preserving topological genus `1` (`Foramen obturatum`), iterative iliac-wing edge refinement, Catmull-Clark level-2 subdivision (`~45,000–54,000` triangles per Os coxae side), dual-ray BVH `>= 2.0 mm` thin-wall-guarded geometric sculpting of 22 mandatory Sapin/TA98 landmarks, 1024px strictly isotropic cortical bone + periosteal rough + fibrocartilage + glossy hyaline acetabular cartilage (`Facies lunata acetabuli`) PBR maps, 24-ray Fibonacci-hemisphere BVH vertex AO (`COLOR_0`), seamless welded split-normals across 23 polygonal submeshes per side (`pelvis_R__*`, `pelvis_L__*`), plus articulated `pelvis_sacrum` context mesh (`FJ3393`).
- `public/models/pelvis-bony-markings.json` — structured 22-landmark manifest, bilateral topology & BVH thickness audit, surface-snapped 3D pin coordinates/normals, SHA-256 lock, TARO male sex-bias disclosure, and honest pending medical review status.
- `assets/blender/pelvis-bony-markings-v1.blend` — reproducible Blender 5.3 source file with packed procedural textures.
- `docs/hq-anatomy-2026-11-23/pelvis/REF_DOSSIER.md` — multi-source anatomical reference dossier.
- `docs/hq-anatomy-2026-11-23/pelvis/PELVIS_MEDICAL_REVIEW_CHECKLIST.md` — 22-landmark + obstetric pelvimetry physician review checklist.

## Specimen Sex-Bias & Clean-Room Declaration
- **TARO Adult Male Specimen Disclosure:** `BodyParts3D 4.0` derives from the Japanese adult male reference model (`TARO`). Measured directly on `FJ3152` + `FJ3288` + `FJ3393`, the 3D pelvis exhibits male (`android`) proportions (`Conjugata anatomica = 10.12 cm`, `Distantia intertuberosa = 8.25 cm`, `Angulus subpubicus ~70–75°`). ClinContour explicitly discloses this specimen sex bias alongside textbook female obstetric norms per M. R. Sapin.
- **Clean-Room Guarantee:** 0% proprietary meshes, textures, labels, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy application were copied, extracted, or used. All anatomical facts and obstetric dimensions were cross-verified against M. R. Sapin (`TA98`), NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html` — confirm NLM terms before commercial use), and OpenStax *Anatomy and Physiology 2e* Ch. 8.3 (`https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis`, **CC BY-NC-SA 4.0** — facts-only study; ZERO OpenStax NC-SA illustrations copied or traced).

## Medical Verification Gate (Mandatory Disclaimer)
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All 22 bony-marking zones and pelvimetry annotations are provisional educational partitions and are strictly excluded from automated exam grading until independently signed off by an anatomy / orthopedic / obstetric specialist against `docs/hq-anatomy-2026-11-23/pelvis/PELVIS_MEDICAL_REVIEW_CHECKLIST.md`.
