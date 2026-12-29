# Humerus Bony Markings 3D Module — Source Provenance & License Notice

## Upstream Source & License
- **Upstream geometry:** BodyParts3D / Anatomography 4.3 (full resolution), Copyright © Database Center for Life Science (DBCLS), curated by Oliver Case (`https://github.com/olivercase/body_parts_3d_api`).
- **Specific upstream bones used:**
  - `FJ3368_BP23164_FMA23130_Right humerus.obj` (SHA-256 `0ad8a599aa3189fe4085c3d2d9b51f38c4aa46dcc8491769b4d5a03fc5666e38`)
  - `FJ3262_BP24066_FMA23131_Left humerus.obj` (SHA-256 `c9512362bc5bb07b29292a5444eda8be7f6f6a0959f59213a695bc6323aa0010`)
  - Packed and verified in `public/models/shoulder-hi.bin` (SHA-256 `46341e10f4f4ad723c94f718102dd5d0e056436efe2520ea325e3de2d0f39ea2`; metadata in `public/models/shoulder-hi.json`).
- **License:** [CC Attribution-Share Alike 2.1 Japan (CC BY-SA 2.1 JP)](https://creativecommons.org/licenses/by-sa/2.1/jp/).
- **Original DBCLS license page:** https://lifesciencedb.jp/bp3d/info_en/license/index.html.
- **Commercialization Caveat (Mandatory):** Per `public/models/shoulder-hi.json`, confirm upstream asset-level legal text and `CC BY-SA 2.1 JP` Share-Alike obligations before any commercial monetization or closed redistribution.

## Derivative Files & Share-Alike Notice
The following derivative files built from `FJ3368` and `FJ3262` retain **CC BY-SA 2.1 Japan** with DBCLS attribution and explicit change notices:
- `public/models/humerus-bony-markings.glb` (live `v1.1.0` glTF 2.0 binary exported from Blender 5.3; SHA-256 recorded in `humerus-bony-markings.json`)
- `public/models/humerus-bony-markings.json` (structured 18-landmark manifest, bilateral topology audit, pin coordinates/normals, and review status)
- `docs/hq-anatomy-2026-11-23/humerus/REF_DOSSIER.md` (multi-source anatomical reference dossier)
- `docs/hq-anatomy-2026-11-23/humerus/HUMERUS_MEDICAL_REVIEW_CHECKLIST.md` (18-landmark independent physician review checklist)

## Clean-Room Declaration
- 0% proprietary meshes, textures, labels, screenshots, or quiz banks from Anatomy Learning or any commercial anatomy application were copied, extracted, or used.
- All osteological reference facts were cross-verified against M. R. Sapin (`TA98`), NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html` — check NLM terms before commercial use), and OpenStax *Anatomy and Physiology 2e* Ch. 8.2 (`CC BY-NC-SA 4.0` — facts-only study; zero OpenStax illustrations reproduced).

## Medical Verification Gate (Mandatory Disclaimer)
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- All 18 bony-marking zones are strictly excluded from automated exam grading until independently verified by an anatomy specialist / physician against `HUMERUS_MEDICAL_REVIEW_CHECKLIST.md`.
