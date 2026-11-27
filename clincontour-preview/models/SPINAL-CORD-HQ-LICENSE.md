# License & Provenance Notice — Spinal Cord, Meninges, Cauda Equina & Transverse Tract Cross-Section HQ (`spinal-cord-hq.glb`)

## License
- **Derivative & Combined Asset License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json`, `public/models/skeleton.json`, `public/models/skeleton.bin`, `public/models/body-5.bin`, and `public/models/body-6.bin` for all verified BodyParts3D 4.0 anchor/context meshes and applying **CC BY 4.0** to all original Blender 5.3 anatomical sculpts and procedural `1024px` PBR textures authored for ClinContour (`03-Anatomy`).
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Strict Pure `CC BY 4.0` Firewall:** **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.** Zero OpenStax `CC BY-NC-SA 4.0` illustrations are copied or traced. Zero proprietary Anatomy Learning / Visible Body / Complete Anatomy / textbook plates or binary meshes are copied or extracted.
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json` & `public/models/skeleton.json`) declares `CC BY 4.0`. Before external commercial distribution or monetization, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations.

## Cryptographic Source Binary Locks (Verified Directly From Disk)
All 3 BodyParts3D 4.0 binary files are verified by SHA-256 and exact byte offsets at Blender build runtime:
- `public/models/skeleton.bin` — `8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52` (`26` clean vertebral canal & `Foramen magnum` context bones: `FJ3309` Occipital, `C1–C7` `FJ3176`/`FJ3177`/`FJ3161`/`FJ3164`/`FJ3167`/`FJ3170`/`FJ3172`, `T1–T12` `FJ3158`/`FJ3160`/`FJ3163`/`FJ3166`/`FJ3169`/`FJ3171`/`FJ3173`/`FJ3174`/`FJ3175`/`FJ3154`/`FJ3155`/`FJ3156`, `L1–L5` `FJ3157`/`FJ3159`/`FJ3162`/`FJ3165`/`FJ3168`, and `Os sacrum` `FJ3393`).
- `public/models/body-5.bin` — `4,022,564` bytes, SHA-256 `32a967198ffed45839968228898f3d246c67f86fb26892c3ae270be30e2f1149` (`FJ1657` `FMA50532` Right anterior spinal artery & `FJ1657M` `FMA50533` Left anterior spinal artery rostral V-union; plus context anchors `FJ1737` `FMA78497` `Central canal of spinal cord` C1–C2 stub and `FJ1725`/`FJ1725M` `FMA3958`/`FMA4066` Right/Left vertebral arteries).
- `public/models/body-6.bin` — `4,035,584` bytes, SHA-256 `1c98dae807210cc51a4abc806134727c9544155cad0cc328cf2e1ae1f954d3ff` (`4` brainstem continuity anchors: `FJ1831`/`FJ1769` `FMA62004` Right/Left `Medulla oblongata`, `FJ1822`/`FJ1775` `FMA67943` Right/Left `Pons`).

## Explicit Honest Provenance Breakdown (`20` Pickable Structures)
1. **BodyParts3D 4.0 Derivative (`geometryOrigin: "bodyparts3d_4_0_derivative"` — `1` pickable structure with disclosed Blender 5.3 extension):**
   - `sc__arteria_spinalis_anterior_et_posteriores` — Unpacks verified `FJ1657` (`FMA50532`) & `FJ1657M` (`FMA50533`) rostral `A. spinalis anterior` V-union from `body-5.bin`, seamlessly continued by original Blender 5.3 educational sculpts for the descending `A. spinalis anterior`, paired `Aa. spinales posteriores`, segmental radicular feeders, and the left `T9–T12` Great Anterior Radicular Artery of Adamkiewicz (`A. radicularis magna`).
2. **Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`, `sourceIds: []`, `conceptId: null` — `19` pickable structures):**
   Because BodyParts3D 4.0 (`atlas.json`) contains **`0` meshes** for spinal cord parenchyma, enlargements, conus medullaris, filum terminale, cauda equina, spinal roots/DRGs, meninges/denticulate ligaments, and transverse gray/white-matter cross-sections, the following `19` structures are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), strictly anchored inside the real measured vertebral canal of `skeleton.bin` (`C1–S5`):
   - Longitudinal macro-anatomy (`10`): `intumescentia-cervicalis`, `pars-thoracica`, `intumescentia-lumbosacralis`, `conus-medullaris` (`L1–L2`), `filum-terminale` (`internum` + `externum`), `cauda-equina` (`L2–Co1`), `radix-anterior-et-posterior`, `ganglion-spinale`, `dura-mater-spinalis` (sac to `S2` + posterior cutaway lid), `arachnoidea-et-pia-lig-denticulatum` (`21` pairs of denticulate ligaments).
   - Enlarged transverse cross-section inset (`8`): `cornu-anterius`, `cornu-posterius`, `cornu-laterale` (`T1–L2`), `canalis-centralis-commissura`, `fasciculus-gracilis-et-cuneatus` (Goll medial / Burdach lateral), `tractus-corticospinalis-lateralis`, `tractus-spinothalamicus`, `tractus-spinocerebellares`.
   - X-Ray clinical guide (`1`): `lumbar-puncture-safe-zone-l3-l4` (below `L1–L2` conus inside `Cisterna lumbalis`).

## Medical Review & Exam Grading Status
- **Medical Review:** `expert_medical_review_pending`
- **Grading Eligibility:** `gradingEligible: false` (`annotationStatus: "provisional_spinal_cord_not_for_official_exam_grading"`)
- **Review Checklist:** `docs/hq-anatomy-2026-11-23/spinal-cord/SPINAL_CORD_MEDICAL_REVIEW_CHECKLIST.md`
