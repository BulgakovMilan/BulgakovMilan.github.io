# License & Provenance Notice — Frontal Right Kidney & Renal Hilum Cutaway HQ v2 (`kidney-frontal-cutaway.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), inheriting the upstream license of BodyParts3D 4.0 for all derivative meshes and applying CC BY 4.0 to the combined model, original Blender 5.3 HQ v2 internal sculpted additions, and procedural PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **License of Upstream Source:** CC BY 4.0 (`public/atlas-full/ATTRIBUTION.md` / `public/models/atlas.json`, `public/models/body-1.bin`, `public/models/body-11.bin`, `public/models/body-13.bin`, `public/models/body-14.bin`; all 4 binary chunks SHA-256 verified at build runtime).
- **Original DBCLS Commercial License Audit Note (Mandatory prior to commercial release):** Upstream DBCLS originally publishes BodyParts3D under [CC BY-SA 2.1 Japan](https://lifesciencedb.jp/bp3d/info_en/license/index.html). Before any commercial monetization or closed-source redistribution, independently confirm the upstream DBCLS -> BodyParts3D 4.0 bundle relicensing chain and honor all attribution / ShareAlike obligations. This notice does not relicense unrelated application source code or referenced textbooks.
- **Included Source Mesh IDs (23 verified BodyParts3D 4.0 meshes across 4 binary chunks: 15 core renal/ureteric/adrenal/vascular meshes grouped into 8 interactive derivative structures + 8 posterior spatial context meshes):**
  - **From `public/models/body-11.bin` (3 core renal + 5 thoracic/lumbar vertebral context meshes):**
    - Right Kidney / Cortex & Outer Capsule Shell (1 mesh → 2 structures): `FJ3147` (`FMA7204`, `urinary` — Right kidney; Catmull-Clark level-2 subdivided with subtle physiological lobulation, bisected along its true coronal center with a carved 3D concave `Sinus renalis` pocket into `kidney__cortex` + hollow X-Ray-ready `kidney__cortex__lid`, and offset `+0.32 mm` outward into the watertight wet-sheen fibrous capsule `kidney__capsule` + `kidney__capsule__lid`)
    - Right Ureter (1 mesh): `FJ3146` (`FMA15571`, `urinary` — Right ureter; subdivided and perpendicularly sliced at the ureteropelvic junction `Z ≈ 1.066 m` down to abdominal `Z = 0.995 m` → `kidney__ureter`, seamlessly docked to sculpted `Pelvis renalis`)
    - Right Adrenal Gland (1 mesh): `FJ3130` (`FMA15629`, `endocrine` — Right adrenal gland / `Glandula suprarenalis dextra`; subdivided with sculpted anterior hilum groove `Sulcus anterior` → `kidney__adrenal`)
    - Posterior Vertebral Context (5 meshes → `kidney__spatial_context`): `FJ3155` (`FMA10059`, T11 vertebra articulating with Costa XI), `FJ3156` (`FMA10081`, T12 vertebra), `FJ3157` (`FMA13072`, L1 vertebra), `FJ3159` (`FMA13073`, L2 vertebra), `FJ3162` (`FMA13074`, L3 vertebra)
  - **From `public/models/body-14.bin` (12 core vascular meshes):**
    - Trunk of Right Renal Artery (1 mesh): `FJ3576` (`FMA66363`, `arterial` — Trunk of right renal artery; subdivided with proximal aortic ostium radial bulge artifact smoothly clamped/tapered to anatomical caliber → `kidney__renal_artery_trunk`)
    - Anterior Division of Right Renal Artery (6 meshes): `FJ3558`, `FJ3559`, `FJ3560`, `FJ3561`, `FJ3562`, `FJ3563` (`FMA70486`, `arterial` — Anterior division of right renal artery, smoothed and extended with original Blender 5.3 interlobar, arcuate, and cortical radiate branches → `kidney__renal_artery_anterior`)
    - Posterior Division of Right Renal Artery (3 meshes): `FJ3573`, `FJ3574`, `FJ3575` (`FMA70489`, `arterial` — Posterior division of right renal artery → `kidney__renal_artery_posterior`)
    - Right Renal Vein & Intrarenal Venous Tree (2 meshes): `FJ3577`, `FJ3578` (`FMA14335`, `venous` — Right renal vein trunk & intrarenal venous tree, smoothed and extended with original Blender 5.3 companion interlobar, arcuate, and cortical radiate venous branches → `kidney__renal_vein`)
  - **From `public/models/body-13.bin` (2 posterior costal context meshes → `kidney__spatial_context`):**
    - `FJ3331` (`FMA8531` — Right eleventh rib / `Costa XI dextra`)
    - `FJ3332` (`FMA8533` — Right twelfth rib / `Costa XII dextra`)
  - **From `public/models/body-1.bin` (1 posterior muscular context mesh → `kidney__spatial_context`):**
    - `FJ1431` (`FMA22342` — Right psoas major / `Musculus psoas major dexter`, trimmed cleanly at `Z >= 0.995 m` to match the abdominal ureter window)

## Explicit Provenance Separation — Original Blender 5.3 HQ v2 Internal Sculpted Geometry (`geometryOrigin: "original_blender_53_hq_sculpt"`, v1 provenance `original_blender_53_schematic`)
Because BodyParts3D 4.0 provides only an exterior shell for `FJ3147` (`Right kidney`) without separate internal medullary pyramids, papillae, renal columns, minor/major calyces, renal pelvis, or renal sinus adipose tissue, the following 7 internal cutaway structures and intrarenal microvascular extensions are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), strictly bounded inside the real coronal silhouette of `FJ3147` (tagged `geometryOrigin: "original_blender_53_hq_sculpt"` with `sourceIds: []` in the v2 manifest — upgraded from `original_blender_53_schematic` in v1 — so they are never misattributed to BodyParts3D):
1. Tessellated coronal cut-face with carved 3D concave `Sinus renalis` pocket and gently dished parenchymal beds on the posterior base of `FJ3147` (`kidney__cortex`), plus hollow watertight interior wall on `kidney__cortex__lid`.
2. `kidney__renal_columns` (`Columnae renales` — 8 continuous arching hourglass cortical columns of Bertin bridging smoothly from the outer cortical rim between adjacent pyramids).
3. `kidney__medulla_pyramids` (`Pyramides renales` — 9 organically varied, asymmetric fluted medullary pyramids including compound polar lobes with parametric converging striation UVs).
4. `kidney__renal_papillae` (`Papillae renales / Area cribrosa` — 9 distinct paler pinkish-ivory conical cribriform apices seated directly inside the hollow minor calyx cups).
5. `kidney__minor_calyces` (`Calices renales minores` — 9 hollow double-walled cupped goblet minor calyces with rounded rim lips embracing the renal papillae inside the carved renal sinus).
6. `kidney__major_calyces` (`Calices renales majores` — 3 asymmetric muscular-fibrous trunks: elongated superior, compact middle, broad inferior).
7. `kidney__renal_pelvis` (`Pelvis renalis` — flattened curved funnel lofted tangentially into the exact perpendicular UPJ cross-section of `FJ3146`).
8. `kidney__sinus_fat` (`Corpus adiposum sinus renalis` — lobulated pale golden-amber adipose pads nestled inside the carved 3D renal sinus recess between calyces and vascular trunks).
9. Intrarenal interlobar (`aa./vv. interlobares`), arcuate (`aa./vv. arcuatae`), and cortical radiate (`aa./vv. corticales radiatae`) branch extensions merged into `kidney__renal_artery_anterior` and `kidney__renal_vein` (explicitly disclosed in `sapinNote` and checklist).

## Derivative Modifications (Reproducible Pipeline)
- **HQ v2 Build Script:** `scripts/blender/build_kidney_hq_v2.py` (Blender 5.3.0; v1 provenance preserved intact in `scripts/blender/build_kidney_cutaway.py`)
- **Blender Source:** `assets/blender/kidney-frontal-cutaway-v2.blend`
- **Manifest:** `public/models/kidney-frontal-cutaway.json` (`id: "kidney-frontal-cutaway-v2"`, `version: "2.2.2"`)
- **Modifications:**
  1. Runtime SHA-256 verification of all 4 upstream binary chunks (`body-1.bin`, `body-11.bin`, `body-13.bin`, `body-14.bin`), vertex welding, degenerate face removal, triangulation, outward normal orientation, and automated GLB roundtrip import verification (`0 invalid polygon normals`).
  2. Catmull-Clark level-2 organic refinement of `FJ3147`, tessellated 3D carved `Sinus renalis` pocket (strictly depth-clamped against posterior outer wall BVH), hollow X-Ray-ready anterior cortical lid (`kidney__cortex__lid`), and watertight `+0.32 mm` wet-sheen fibrous capsule (`kidney__capsule` + `kidney__capsule__lid`).
  3. Perpendicular tangent-aligned UPJ slicing of `FJ3146` for seamless pelvis-ureter continuity, smooth radial balloon clamping of proximal `FJ3576` renal artery trunk, and anterior hilum sulcus refinement on `FJ3130` right adrenal gland.
  4. Original 1024×1024 seamless procedural PBR Albedo (sRGB) + Roughness (Non-Color) + Tangent Normal (Non-Color) maps for all 9 core renal tissue families (plus 512px lean matte context maps for Ribs XI–XII, T11–L3, and Right Psoas Major) and 24-ray inter-structure contact BVH vertex ambient occlusion (`COLOR_0`), exported to GLB with WEBP quality 86.
  5. Surface-snapped 3D pin coordinates, 6 matched studio EEVEE QA renders + 3×2 contact sheet + v1-vs-v2 Before/After comparison sheet, and M. R. Sapin / TA98 Russian + Latin educational annotations.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning or any other commercial atlas were used, inspected at binary level, extracted, or copied.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_kidney_cutaway_not_for_official_exam_grading"`).
- **Checklist:** `docs/benchmarks/anatomy-learning-2026-11-22/KIDNEY_MEDICAL_REVIEW_CHECKLIST.md`.
