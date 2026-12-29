# License & Provenance Notice — Endocrine Glands & Lymphoid System HQ (`endocrine-lymphatic-hq.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json` and `public/models/body-{6,9,10,11,13,14}.bin` for all derivative meshes and applying CC BY 4.0 to the combined model, all 11 original Blender 5.3 anatomical sculpts, and all procedural `1024px` hero / `512px` secondary PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations.
- **Strict License Isolation Firewall:** **ZERO `CC BY-SA 4.0` Z-Anatomy meshes are mixed into `endocrine-lymphatic-hq.glb`.** Any future Z-Anatomy lymphatic dataset remains strictly isolated in a separate `CC BY-SA 4.0` package.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Chunks (all 6 chunks SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-6.bin` — `4,035,584` bytes, SHA-256 `1c98dae807210cc51a4abc806134727c9544155cad0cc328cf2e1ae1f954d3ff`
  - `public/models/body-9.bin` — `4,018,260` bytes, SHA-256 `0aa8aa09a379a2d759872659a2ef68fc4510ee37e435c4ebc63ee679722a4547`
  - `public/models/body-10.bin` — `4,046,108` bytes, SHA-256 `4a959d998acd35cf88518a0f2f8ab99b42d9f69c7ce0d6a814df315eeac807ac`
  - `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
  - `public/models/body-13.bin` — `4,004,548` bytes, SHA-256 `4c51b6be85d5b705d2b52b79b9ad1cdae0b65ad03c9402a2f2673c7633fd94f3`
  - `public/models/body-14.bin` — `2,300,452` bytes, SHA-256 `58604526a0cd9e7dca4d8587cd9a42f9dd03ec6c4ebbc22a9bf017b31246f7e7`
- **Included Source Mesh IDs (22 disk-verified BP3D 4.0 meshes grouped into 7 pickable derivative structures):**
  - **Central Neuroendocrine (`public/models/body-6.bin` — 2 parts → 2 pickable structures):**
    - Pituitary gland (`FJ1796`, `FMA13889`, `pos=1999468`, `592v/1,134t`) + disclosed Blender 5.3 sculpted adeno-/neurohypophysis interlobar cleft & infundibulum → `endolymph__hypophysis`
    - Pineal body (`FJ1795`, `FMA62033`, `pos=1987252`, `292v/580t`) → `endolymph__corpus_pineale`
  - **Cervical Thyroid-Bed & Bilateral Venous-Angle Anchor Context (`body-{9,10,14}.bin` — 9 parts → 1 multi-material structure `endolymph__larynx_trachea_carotid_context`):**
    - Thyroid cartilage (`FJ2808`, `FMA55099`, `body-10.bin`, `pos=2614132`, `1,081v/2,058t`)
    - Cricoid cartilage (`FJ2769`, `FMA9615`, `body-10.bin`, `pos=1062024`, `838v/1,514t`)
    - Trachea (`FJ2541`, `FMA7394`, `body-9.bin`, `pos=605032`, `1,172v/2,196t`)
    - Right & Left common carotid arteries (`FJ3564` `FMA3941`, `FJ3483` `FMA4058`, `body-14.bin`)
    - Left `Angulus venosus` Pirogovi (`FJ3485` `FMA4762` Left IJV + `FJ3486` `FMA4763` Left subclavian vein, `body-14.bin`)
    - Right `Angulus venosus` (`FJ3585` `FMA4754` Right IJV + `FJ3587` `FMA4755` Right subclavian vein, `body-14.bin`)
  - **Adrenal Glands with Coronal Cutaway & Asymmetric Venous Drainage (`body-{11,13,14}.bin` — 6 parts → 2 pickable structures + 2 cutaway lids):**
    - Right adrenal (`FJ3130` `FMA15629`, `body-11.bin`, `734v/1,464t`) + Right suprarenal vein (`FJ3580` `FMA14343`, `body-14.bin`) + Inferior vena cava (`FJ3659` `FMA10951`, `body-14.bin`) + disclosed Blender 5.3 coronal `Cortex`/`Medulla` cutaway & anterior lid → `endolymph__glandula_suprarenalis_dextra` (+ `__lid`)
    - Left adrenal (`FJ3129` `FMA15630`, `body-11.bin`, `791v/1,578t`) + Left suprarenal vein (`FJ3480` `FMA14349`, `body-13.bin`) + Left renal vein (`FJ3477` `FMA14336`, `body-13.bin`) + disclosed Blender 5.3 coronal `Cortex`/`Medulla` cutaway & anterior lid → `endolymph__glandula_suprarenalis_sinistra` (+ `__lid`)
  - **Primary & Secondary Lymphoid Organs (`body-{9,11,14}.bin` — 5 parts → 2 derivative structures):**
    - Left & Right lobes of thymus (`FJ3150` `FMA71195`, `FJ3151` `FMA71194`, `body-11.bin`) + disclosed subtle Blender 5.3 thymic lobulation → `endolymph__thymus_lobes`
    - Spleen (`FJ2561` `FMA7196`, `body-9.bin`, `624v/1,206t`) + disclosed Blender 5.3 notched `Margo superior crenatus` & gastric/renal/colic impressions + Splenic artery (`FJ2562` `FMA14773`, `body-9.bin`) + Splenic vein (`FJ3641` `FMA14331`, `body-14.bin`) → `endolymph__splen_notched_hilum`

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 (`public/models/atlas.json`) contains **`0` standalone meshes** for `Glandula thyroidea`, `Glandulae parathyroideae`, `Anulus lymphoideus pharyngis`, `Cisterna chyli`, `Ductus thoracicus`, `Ductus lymphaticus dexter`, and `Nodi lymphoidei`, the following **11 structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), tightly calibrated to the real BP3D larynx/trachea/carotid/venous-angle & thoracoabdominal anchors:
1. `endolymph__glandula_thyroidea_lobus_dexter` — Lobulated brownish-red vascular right thyroid lobe clasping verified `FJ2541` tracheal rings & `FJ2808` thyroid lamina.
2. `endolymph__glandula_thyroidea_lobus_sinister` — Lobulated brownish-red vascular left thyroid lobe.
3. `endolymph__isthmus_lobus_pyramidalis` — Thyroid isthmus bridging tracheal rings 2–4 + midline/left-paramedian `Lobus pyramidalis` ascending toward hyoid.
4. `endolymph__glandulae_parathyroideae_4` — Four distinct golden-ochre ovoid parathyroid glands seated on posterior thyroid capsule alongside tracheoesophageal groove (`N. laryngeus recurrens`).
5. `endolymph__anulus_lymphoideus_waldeyer` — Pirogov–Waldeyer pharyngeal lymphoid ring (`Tonsilla pharyngea`, `tubariae`, `palatinae`, `lingualis`).
6. `endolymph__cisterna_chyli` — L1–L2 retro-aortic saccular confluence receiving right/left lumbar & intestinal lymphatic trunks.
7. `endolymph__ductus_thoracicus` — Beaded emerald-green valved thoracic duct ascending through T12 aortic hiatus, crossing left at T5, and arching into verified Left `Angulus venosus` (`FJ3485`+`FJ3486`) — drains 3/4 of body.
8. `endolymph__ductus_lymphaticus_dexter` — Short right lymphatic duct uniting right jugular/subclavian/bronchomediastinal trunks into verified Right `Angulus venosus` (`FJ3585`+`FJ3587`) — drains right upper quadrant (1/4 of body).
9. `endolymph__nodi_cervicales_virchow` — Bilateral deep cervical lymph node chains + prominent left supraclavicular Virchow's sentinel node (Troisier's sign).
10. `endolymph__nodi_axillares_mediastinales_mesenterici` — Regional axillary, tracheobronchial/mediastinal, and mesenteric/para-aortic sentinel lymph node groups.
11. `endolymph__lymph_node_macro_cutaway` (+ toggleable capsule cutaway lid `endolymph__lymph_node_macro_cutaway__lid`) — Exploded cutaway lymph node showing fibrous capsule, trabeculae, B-cell cortical germinal follicles, T-cell paracortex, medulla, and valved afferent/efferent lymphatics.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, Z-Anatomy `CC BY-SA 4.0`, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed. OpenStax *Anatomy and Physiology 2e* (`CC BY-NC-SA 4.0`) was consulted strictly for medical facts verification with zero visual reproduction.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_endocrine_lymphatic_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/endocrine-lymphatic/ENDOCRINE_LYMPHATIC_MEDICAL_REVIEW_CHECKLIST.md`.
