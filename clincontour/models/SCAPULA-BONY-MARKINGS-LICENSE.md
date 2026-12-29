# Scapula Bony Markings 3D Vertical Slice — Source Provenance & License Notice

## Upstream Source & License
- **Upstream geometry:** BodyParts3D / Anatomography 4.3 (full resolution), Copyright © Database Center for Life Science (DBCLS), curated by Oliver Case (`https://github.com/olivercase/body_parts_3d_api`).
- **Specific upstream bones used:**
  - `FJ3384_BP23090_FMA13395_Right scapula.obj` (SHA-256 `3873c4310d32f3269af812eac978aa32292359f5bd4af7f7e422b7f87b835a6f`)
  - `FJ3279_BP23279_FMA13396_Left scapula.obj` (SHA-256 `87cebf8702718e03dd10afbee87a50abce47139802ff305c749b33f40d451fda`)
  - Packed and verified in `public/models/shoulder-hi.bin` (SHA-256 `46341e10f4f4ad723c94f718102dd5d0e056436efe2520ea325e3de2d0f39ea2`).
- **License:** [CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- **Original DBCLS license page:** https://lifesciencedb.jp/bp3d/info_en/license/index.html.

## Derivative Files & Share-Alike Notice
The following derivative files retain **CC BY-SA 2.1 Japan** with DBCLS attribution and change notices:
- `assets/blender/scapula-bony-markings-v1.blend` (Blender 5.3 source scene with packed procedural cortical bone PBR textures)
- `public/models/scapula-bony-markings.glb` (glTF 2.0 binary exported from Blender 5.3; SHA-256 recorded in `scapula-bony-markings.json`)
- `public/models/scapula-bony-markings.json` (structured 20-zone HQ v2 manifest — expanded from 16 zones in v1 — topology audit, exact surface-snapped pin coordinates/normals, and review status)
- `scripts/blender/build_scapula_bony_markings.py` (v1 reproducible Blender 5.3 build script — 16 landmark zones)
- `scripts/blender/build_scapula_hq_v2.py` (HQ v2 reproducible Blender 5.3 build script — 20 landmark zones + 17 toggleable `Origo/Insertio` muscle attachment overlays, `assets/blender/scapula-bony-markings-v2.blend`)
- `docs/benchmarks/anatomy-learning-2026-11-22/BLENDER_QA/*.png` & `docs/hq-anatomy-2026-11-23/scapula/BLENDER_QA/*.png` (Blender 5.3 studio QA renders and contact sheets)

No proprietary meshes, textures, labels, or quiz data from any commercial anatomy application were copied, extracted, or used.

## Summary of Technical Modifications (Blender 5.3)
1. **Topology repair:** welded coincident vertices at 0.05 mm tolerance, removed 1 stray 3-vertex disconnected island on `FJ3384`, filled raw open boundary seams (`80` boundary edges on right, `40` on left), recalculated consistent outward face normals, and verified genus-0 watertight manifoldness (`0` non-manifold edges, `0` boundary edges, `0` loose vertices, `0` degenerate faces; `26,172` triangles right / `28,106` triangles left).
2. **PBR surface & shading:** generated original seamless procedural cortical bone PBR textures (albedo, roughness, tangent-space normal map) and pearlescent articular cartilage albedo; computed 40-ray BVH hemisphere Ambient Occlusion per vertex (`COLOR_0`); preserved exact custom split normals from the unified smooth manifold shell across all sub-mesh boundaries.
3. **Provisional polygonal landmark segmentation:** partitioned both bilateral scapulae into 16 (v1) / 20 (HQ v2, adding `trigonum spinae`, `collum scapulae`, `angulus acromii`, `lineae musculares` with BVH blade thickness protection `>= 0.95 mm`) contiguous polygonal Sapin/TA98 bony-marking zone sub-meshes plus neutral `bone_corpus`, with surface-snapped 3D pin coordinates and outward normals.
4. **HQ v2 toggleable `Origo/Insertio` muscle attachment overlays (`build_scapula_hq_v2.py`):** 17 bilateral 3D muscle footprint overlays (11 red `Origo` + 6 cyan `Insertio` under `origo_insertio_root`, default-hidden scale `1e-5` until toggled by the student), authored as original Blender 5.3 derivative geometry on the same BodyParts3D 4.3 CC BY-SA 2.1 Japan scapulae.

## Medical Verification Gate (Mandatory Disclaimer)
- **Status:** `expert_medical_review_pending` (`provisional_polygonal_zones_not_for_automated_grading`).
- **Automated grading policy:** The 20 polygonal bony-marking zones (16 in v1, 20 in HQ v2) are available for interactive study and visual exploration ONLY and are **explicitly excluded from automated exam grading** until independently verified by an anatomy specialist / physician against the Sapin curriculum and TA98.
- Whole-bone practice (`Правая лопатка` / `Левая лопатка`) continues to grade strictly against the verified whole-bone BodyParts3D 4.3 source identities (`FJ3384` / `FJ3279`).
