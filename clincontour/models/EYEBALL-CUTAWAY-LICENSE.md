# License & Provenance Notice — 3-Layer Right Eyeball & Orbit Cutaway (`eyeball-3layer-cutaway.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), inheriting the upstream license of BodyParts3D 4.0.
- **License URL:** https://creativecommons.org/licenses/by/4.0/

## Upstream Source Attribution
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **License of Upstream Source:** CC BY 4.0 (`public/atlas-full/ATTRIBUTION.md` / `public/models/atlas.json` / `public/models/body-0.bin`).
- **Original DBCLS Commercial License Audit Note (Mandatory prior to commercial release):** Upstream DBCLS originally publishes BodyParts3D under [CC BY-SA 2.1 Japan](https://lifesciencedb.jp/bp3d/info_en/license/index.html). Before any commercial monetization or closed-source redistribution, independently confirm the upstream DBCLS -> BodyParts3D 4.0 bundle relicensing chain and honor all attribution / ShareAlike obligations. This notice does not relicense unrelated application source code or referenced textbooks.
- **Included Source Mesh IDs (19 source meshes grouped into 18 verified right eyeball & orbit structures from `body-0.bin`):**
  - Fibrous Coat (2): `FJ1368` (`FMA58271` Right sclera), `FJ1340` (`FMA58239` Right cornea)
  - Vascular Coat / Uvea (3): `FJ1336` + `FJ1337` (`FMA58299` Right choroid), `FJ1338` (`FMA58483` Right corona ciliaris), `FJ1348` (`FMA58236` Right iris)
  - Inner Coat (1): `FJ1367` (`FMA58607` Optic part of right retina)
  - Refractive Apparatus (4): `FJ1356` (`FMA58242` Right lens), `FJ1371` (`FMA58839` Suspensory ligament of right lens), `FJ1382` (`FMA58828` Right vitreous body), `FJ1332` (`FMA58081` Anterior chamber of right eyeball)
  - Optic Nerve & Lacrimal Apparatus (2): `FJ1364` (`FMA50875` Right optic nerve), `FJ1350` (`FMA59102` Right lacrimal gland)
  - Extraocular Muscles (6): `FJ1374` (`FMA49044` Right superior rectus), `FJ1346` (`FMA49046` Right inferior rectus), `FJ1359` (`FMA49056` Right medial rectus), `FJ1355` (`FMA49054` Right lateral rectus), `FJ1373` (`FMA49052` Right superior oblique), `FJ1345` (`FMA49050` Right inferior oblique)
- **Strict Exclusions:** Contralateral stray islands (`x > -0.005 m`) on source meshes are stripped during clean right-eyeball extraction; misclassified non-ocular structures (`Flexor retinaculum`, `Choroid plexus`, `Lacrimal bone`) are strictly excluded.

## HQ v2 Upgrade Provenance (`scripts/blender/build_eyeball_hq_v2.py`)
- Retains **CC BY 4.0** with zero license mixing (`body-0.bin` BP3D 4.0 + original clean-room Blender 5.3 micro-anatomy).
- Adds 1 verified BodyParts3D 4.0 orbital pulley mesh (`FJ1380` `FMA49067` `Trochlea musculi obliqui superioris` from `body-0.bin`) plus **8 original Blender 5.3 sculpted `hqDetailMeshes`** honestly tagged `original_blender_53_hq_sculpt`: `Macula lutea et fovea centralis`, `Discus nervi optici`, `Arteria centralis retinae`, `Vena centralis retinae`, `Processus ciliares` (76 radial folds), `Ora serrata`, `Sinus venosus sclerae` (Schlemm canal), and `Limbus corneae`, together with 1024px sRGB procedural wet ocular PBR textures and `COLOR_0` BVH crevice AO.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning or any other commercial atlas were used, inspected at binary level, extracted, or copied.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`).
- **Checklist:** `docs/benchmarks/anatomy-learning-2026-11-22/EYE_MEDICAL_REVIEW_CHECKLIST.md`.
