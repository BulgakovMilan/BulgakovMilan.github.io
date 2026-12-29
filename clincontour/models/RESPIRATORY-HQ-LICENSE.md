# License & Provenance Notice — Respiratory System HQ Cutaway (`respiratory-hq-cutaway.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json` and `public/models/body-{8,9,10,11}.bin` for all derivative meshes and applying CC BY 4.0 to the combined model, original Blender 5.3 sculpted lung lobes, fissures, carina & parietal pleura, and procedural `1024px` PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations. **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.**

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Chunks (all 4 chunks SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-8.bin` — `4,028,452` bytes, SHA-256 `18beacfdeadc8ad483d692672aae165f4323704cd7a9bfcbebbd703f5e268e25`
  - `public/models/body-9.bin` — `4,018,260` bytes, SHA-256 `0aa8aa09a379a2d759872659a2ef68fc4510ee37e435c4ebc63ee679722a4547`
  - `public/models/body-10.bin` — `4,046,108` bytes, SHA-256 `4a959d998acd35cf88518a0f2f8ab99b42d9f69c7ce0d6a814df315eeac807ac`
  - `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
- **Included Source Mesh IDs (126 disk-verified BP3D meshes grouped into 13 pickable derivative structures):**
  - **From `public/models/body-10.bin` (14 laryngeal parts → 6 pickable laryngeal structures):**
    - Thyroid cartilage (`FJ2808`, `FMA55099`, `pos=2614132`, `1,081v/2,058t`) → `resp__cartilago_thyroidea`
    - Cricoid cartilage (`FJ2769`, `FMA9615`, `pos=1062024`, `838v/1,514t`; excludes duplicate `FJ2440` in `body-8.bin`) → `resp__cartilago_cricoidea`
    - Epiglottis (`FJ2770`, `FMA55130`, `pos=1095276`, `1,821v/1,780t`) → `resp__epiglottis`
    - Arytenoids, Corniculates, Vocal Ligaments & Vocalis (`FJ2792` `FMA55113`, `FJ2775` `FMA55114`, `FJ2793` `FMA55115`, `FJ2776` `FMA55116`, `FJ2805` `FMA55245`, `FJ2787` `FMA55246`, `FJ2806` `FMA46592`, `FJ2788` `FMA46593`) → `resp__cartilagines_arytenoideae_glottis`
    - Median cricothyroid ligament (`FJ2789`, `FMA55237`, `pos=1874712`, `1,265v/1,236t`) → `resp__ligamentum_cricothyroideum_medianum`
    - Right & Left posterior crico-arytenoid muscles (`FJ2800` `FMA46577`, `FJ2782` `FMA46578`) → `resp__musculus_cricoarytenoideus_posterior`
  - **From `public/models/body-8.bin` & `public/models/body-9.bin` (101 tracheobronchial airway meshes → 4 pickable derivative structures):**
    - Trachea (`FJ2541`, `FMA7394`, `body-9.bin`, `pos=605032`, `1,172v/2,196t`) + disclosed Blender 5.3 sculpted 18 horseshoe hyaline C-rings (`Cartilagines tracheales`) & smooth posterior `Paries membranaceus` → `resp__trachea_cartilagines`
    - Right main bronchus proper (`FJ2539`, `FMA68418`, `body-9.bin`, `pos=542996`, `1,444v/2,346t`) → `resp__bronchus_principalis_dexter`
    - Left main bronchus (`FJ2450`, `FMA7396`, `body-8.bin`, `pos=3970324`, `1,500v/2,594t`) → `resp__bronchus_principalis_sinister`
    - All **98** segmental & subsegmental bronchial tree meshes (`B I–X` bilaterally across **20** FMA concepts) → `resp__bronchi_segmentales_tree`:
      - Right Superior (`B I` `FMA68211`: `FJ2454`, `FJ2520`–`FJ2526`; `B II` `FMA68213`: `FJ2458`, `FJ2515`–`FJ2519`; `B III` `FMA68212`: `FJ2453`, `FJ2509`–`FJ2514`)
      - Right Middle (`B IV` `FMA68215`: `FJ2449` [`body-8.bin`], `FJ2503`–`FJ2505`; `B V` `FMA68214`: `FJ2451`, `FJ2506`–`FJ2508`)
      - Right Inferior (`B VI` `FMA68216`: `FJ2459`, `FJ2495`–`FJ2502`; `B VII` `FMA68218`: `FJ2456`, `FJ2488`; `B VIII` `FMA68321`: `FJ2452`, `FJ2493`–`FJ2494`; `B IX` `FMA68220`: `FJ2455`, `FJ2490`–`FJ2492`; `B X` `FMA68221`: `FJ2457`, `FJ2470`, `FJ2481`, `FJ2486`–`FJ2487`, `FJ2489`)
      - Left Superior & Lingula (`B I` `FMA68223`: `FJ2444` [`body-8.bin`], `FJ2460`–`FJ2464`; `B II` `FMA68225`: `FJ2447` [`body-8.bin`], `FJ2465`–`FJ2466`; `B III` `FMA68222`: `FJ2443` [`body-8.bin`], `FJ2467`–`FJ2469`, `FJ2471`–`FJ2474`; `B IV` `FMA68226`: `FJ2540`, `FJ2476`–`FJ2478`; `B V` `FMA68227`: `FJ2441` [`body-8.bin`], `FJ2475`)
      - Left Inferior (`B VI` `FMA68228`: `FJ2448` [`body-8.bin`], `FJ2479`–`FJ2480`, `FJ2482`–`FJ2485`; `B VII` `FMA68230`: `FJ2442` [`body-8.bin`], `FJ2537`; `B VIII` `FMA68231`: `FJ2535`–`FJ2536`, `FJ2538`; `B IX` `FMA68232`: `FJ2445` [`body-8.bin`], `FJ2532`–`FJ2534`; `B X` `FMA68233`: `FJ2446` [`body-8.bin`], `FJ2527`–`FJ2531`)
  - **From `public/models/body-11.bin` (11 hilar vascular & diaphragmatic parts → 3 pickable derivative structures):**
    - Right Hilum Pulmonary Vessels (`FJ3019` `FMA50872` Right pulmonary artery; `FJ3020` `FMA49914` Right superior pulmonary vein; `FJ3040` `FMA49911` Right inferior pulmonary vein) → `resp__hilum_pulmonis_dextri_bav`
    - Left Hilum Pulmonary Vessels (`FJ2966` `FMA8612` Pulmonary trunk; `FJ2924` `FMA50873` Left pulmonary artery; `FJ2925`/`FJ2933` `FMA49916` Left superior pulmonary veins; `FJ2944`/`FJ2950`/`FJ2955` `FMA49913` Left inferior pulmonary veins) → `resp__hilum_pulmonis_sinistri_abv`
    - Diaphragm (`FJ3131`, `FMA13295`, `pos=2832572`, `8,469v/15,074t`) → `resp__diaphragma_respiratory_context`

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 (`public/models/atlas.json`) contains **`0` standalone meshes** for `Pulmo dexter`, `Pulmo sinister`, interlobar fissures, `Carina tracheae` internal saddle ridge, tracheal C-ring relief, and `Pleura`, the following **9 structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) plus the disclosed 18 hyaline C-ring reliefs on `resp__trachea_cartilagines` are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), tightly calibrated to the real BP3D bronchial tree (`FJ2441`–`FJ2540`), cardiac envelope, thoracic rib cage, and `Diaphragma` (`FJ3131`):
1. `resp__carina_tracheae` — Internal sagittal bifurcation ridge (`Carina tracheae`) at the exact `FJ2541`→`FJ2539`/`FJ2450` junction (`T4–T5` / `Angulus sterni`).
2. `resp__pulmo_dexter_lobus_superior` (+ toggleable anterior cutaway lid `resp__pulmo_dexter_lobus_superior__lid`) — Sculpted right superior lobe enclosing `B I–III`.
3. `resp__pulmo_dexter_lobus_medius` (+ toggleable anterior cutaway lid `resp__pulmo_dexter_lobus_medius__lid`) — Sculpted right middle lobe enclosing `B IV–V`.
4. `resp__pulmo_dexter_lobus_inferior` (+ toggleable anterior cutaway lid `resp__pulmo_dexter_lobus_inferior__lid`) — Sculpted right inferior lobe enclosing `B VI–X` above the right dome of `FJ3131`.
5. `resp__fissurae_pulmonis_dextri` — Interlobar `Fissura obliqua` & `Fissura horizontalis` visceral-pleura septa & cutaway wall rims on the right lung.
6. `resp__pulmo_sinister_lobus_superior_lingula` — Sculpted left superior lobe featuring deep `Incisura cardiaca` and projecting `Lingula pulmonis sinistri` enclosing left `B I–V`.
7. `resp__pulmo_sinister_lobus_inferior` — Sculpted left inferior lobe enclosing left `B VI–X` above the lower left dome of `FJ3131`.
8. `resp__fissura_obliqua_sinistra` — Oblique interlobar fissure dividing the two lobes of the left lung.
9. `resp__pleura_cupula_recessus` — Translucent bilateral parietal pleural sacs showing `Cupula pleurae` (`2–3 cm` above clavicle) and deep 2-rib `Recessus costodiaphragmaticus` above `FJ3131`.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_respiratory_cutaway_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/respiratory-system/RESPIRATORY_MEDICAL_REVIEW_CHECKLIST.md`.
