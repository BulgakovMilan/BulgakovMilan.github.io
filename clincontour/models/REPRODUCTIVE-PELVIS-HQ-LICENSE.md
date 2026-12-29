# License & Provenance Notice — Dual-Mode Male & Female Reproductive System & Pelvic Floor HQ (`reproductive-pelvis-hq.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json`, `public/models/skeleton.json`, and `public/models/body-{1,9,11}.bin` / `skeleton.bin` for all derivative meshes and applying CC BY 4.0 to the combined dual-sex model, all original Blender 5.3 anatomical sculpts (including all 9 female reproductive structures and male internal cutaway details), and procedural `1024px` hero / `512px` secondary PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json` and `public/models/skeleton.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations. **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.**

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 (TARO Adult Male Donor) — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Files (all 4 files SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-1.bin` — `4,526,484` bytes, SHA-256 `aa077a4675f0d0dd3c9b0af39dc8cf6bcb348c3bf7d283478d4206ce30a5a0de`
  - `public/models/body-9.bin` — `4,018,260` bytes, SHA-256 `0aa8aa09a379a2d759872659a2ef68fc4510ee37e435c4ebc63ee679722a4547`
  - `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
  - `public/models/skeleton.bin` — `8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`
- **Included Source Mesh IDs (31 disk-verified BP3D 4.0 meshes grouped into 11 pickable derivative structures):**
  - **From `public/models/body-11.bin` (ALL 12 TARO male reproductive meshes + 2 urinary meshes → 8 derivative structures):**
    - Left & Right testis (`FJ3138` `FMA7212`, `pos=3271944`, `107v/210t`; `FJ3142` `FMA7211`, `pos=3309536`, `108v/212t`) + disclosed Blender 5.3 coronal cutaway `Tunica albuginea`, `Mediastinum testis`, `Lobuli testis`, 7 scrotal wall coats & toggleable `__lid` → `repro__testis_tunica_lobuli`
    - Left & Right epididymis (`FJ3136` `FMA18257`, `pos=3257280`, `180v/230t`; `FJ3141` `FMA18256`, `pos=3306552`, `115v/76t` upgraded to HQ `Caput`/`Corpus`/`Cauda`) → `repro__epididymis_parts`
    - Left & Right deferent ducts (`FJ3135` `FMA19236`, `pos=3235012`, `689v/822t`; `FJ3140` `FMA19235`, `pos=3285712`, `667v/736t`) + sculpted `Ampulla` → `repro__ductus_deferens_funiculus`
    - Left & Right seminal vesicles (`FJ3137` `FMA19388`, `pos=3263280`, `240v/362t`; `FJ3143` `FMA19387`, `pos=3314024`, `232v/354t`) + disclosed Blender 5.3 sculpted `Ductus ejaculatorius` → `repro__glandula_vesiculosa_ejaculatorius`
    - Prostate (`FJ3139` `FMA9600`, `pos=3276392`, `223v/442t`) + disclosed Blender 5.3 sagittal cutaway McNeal zones, `Colliculus seminalis` & toggleable `__lid` → `repro__prostata_zones_colliculus`
    - Corpus cavernosum & Corpus spongiosum of penis (`FJ3132` `FMA19618`, `pos=3165904`, `698v/1,070t`; `FJ3133` `FMA19617`, `pos=3191308`, `280v/544t`) → `repro__corpora_cavernosa_spongiosum`
    - Glans penis & Male urethra (`FJ3134` `FMA18247`, `pos=3202876`, `900v/1,328t`; `FJ3148` `FMA19667`, `pos=3422312`, `269v/306t`) → `repro__glans_penis_urethra_masculina`
    - Urinary bladder (`FJ3149` `FMA15900`, `pos=3430828`, `126v/224t`) + disclosed Blender 5.3 sagittal cutaway `Trigonum vesicae` & toggleable `__lid` → `repro__vesica_urinaria_trigonum`
  - **From `public/models/body-9.bin` (ALL 12 bilateral pelvic-floor & anal sphincter meshes — excludes duplicate `body-1/2/3.bin` parts `FJ1449M`, `FJ1450`, `FJ1450M`, `FJ1453M`, `FJ1457M`, `FJ1458M`, `FJ1465`, `FJ1465M`):**
    - `Diaphragma pelvis`: Left/Right coccygeus (`FJ2542` `FMA46444`, `FJ2547` `FMA46443`), Left/Right iliococcygeus (`FJ2544` `FMA45859`, `FJ2549` `FMA45858`), Left/Right pubococcygeus (`FJ2545` `FMA45855`, `FJ2550` `FMA45854`), Left/Right puborectalis (`FJ2546` `FMA45857`, `FJ2551` `FMA45856`), Left/Right `Arcus tendineus m. levatoris ani` (`FJ2552` `FMA46442`, `FJ2553` `FMA46442`) → `repro__diaphragma_pelvis_levator_ani`
    - External anal sphincter (`FJ2543` `FMA21930`, `FJ2548` `FMA21930`) → combined into `repro__perineum_sphincter_ani_ischioanalis`
  - **From `public/models/body-1.bin` (2 lateral ischioanal-fossa wall muscles):**
    - Right & Left `M. obturatorius internus` (`FJ1426` `FMA22324`, `pos=2307908`, `1,084v/1,250t`; `FJ1426M` `FMA22325`, `pos=2342420`, `1,091v/1,258t` — lateral wall of `Fossa ischioanalis` / Alcock's canal) + sculpted `Corpus perineale` / `Membrana perinei` → `repro__perineum_sphincter_ani_ischioanalis`
  - **From `public/models/skeleton.bin` (3 bony pelvic context meshes):**
    - Right hip bone (`FJ3152` `FMA16586`, `pos=1616812`, `1,036v/1,898t` — toggleable sagittal cutaway `__lid`), Left hip bone (`FJ3288` `FMA16587`, `pos=5999172`, `986v/1,808t`), and Sacrum (`FJ3393` `FMA16202`, `pos=7937776`, `2,771v/5,058t`) → `repro__pelvis_sacrum_context`
  - **Coordinate Calibration-Only Disk Anchors (not exported directly; verified to align female organs & peritoneal reflections):**
    - `FJ2571` (`FMA14544`, Rectum, `body-9.bin`), `FJ3144` (`FMA15572`, Left ureter, `body-11.bin`), `FJ3146` (`FMA15571`, Right ureter, `body-11.bin`).

## Explicit Provenance Separation — Honest `0`-Female-Mesh TARO Disclosure & Original Blender 5.3 Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 TARO (`public/models/atlas.json`) is a single adult male donor containing **`0` female reproductive meshes** and `0` standalone meshes for Cowper's glands or pelvic peritoneal reflections, the following **11 structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) — plus the disclosed internal cutaway micro-details noted above — are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), tightly calibrated to the real BP3D pelvic cavity, bladder (`FJ3149`), rectum (`FJ2571`), distal ureters (`FJ3144`/`FJ3146`), and pelvic floor:
1. `repro__glandulae_bulbourethrales` — Paired Cowper's glands & ducts in `Spatium perinei profundum` (male).
2. `repro__excavatio_rectovesicalis` — Glossy translucent male peritoneal reflection between bladder & rectum.
3. `repro__uterus_fundus_corpus_isthmus` (+ `__lid`) — Female uterus in `Anteflexio ~110°` / `Anteversio ~90°` with 3-layer wall cutaway (`Perimetrium`, `Myometrium`, `Endometrium`).
4. `repro__cervix_uteri_plicae_palmatae` — `Portio supravaginalis/vaginalis`, `Ostium uteri`, and `Plicae palmatae`.
5. `repro__tuba_uterina_4parts_fimbriae` — Bilateral 4-segment uterine tubes (`Pars uterina`, `Isthmus`, `Ampulla`, `Infundibulum` + `Fimbriae tubae`).
6. `repro__ovarium_folliculi_corpus_luteum` — Bilateral ovaries (`Extremitas tubaria/uterina`, `Hilum`) + cutaway cortical follicles & `Corpus luteum`.
7. `repro__vagina_fornix_posterior` — Fibromuscular vagina & deep `Fornix vaginae posterior` bordering Douglas pouch.
8. `repro__ligamentum_latum_mesosalpinx_mesovarium` — Translucent draped `Lig. latum uteri` (`Mesometrium`, `Mesosalpinx`, `Mesovarium`).
9. `repro__ligamenta_teres_cardinale_sacrouterinum_suspensorium` — `Lig. teres uteri`, `Lig. cardinale`, `Lig. sacrouterinum`, and `Lig. suspensorium ovarii` with ovarian vessels.
10. `repro__excavatio_rectouterina_douglas` — Lowest female peritoneal recess (`Excavatio rectouterina`, culdocentesis landmark) + `Excavatio vesicouterina`.
11. `repro__ureter_arteria_uterina_crossing` — Surgical X-Ray landmark **"Water under the bridge"** (`A. uterina` crossing anterior/superior to pelvic ureter `1.5–2 cm` lateral to cervix).

### Planned Upstream Female Reference Upgrade (Pure `CC BY 4.0`)
- **NIH HuBMAP Human Reference Atlas (HRA) Female 3D Reference Organs v1.5** (`https://humanatlas.io/3d-reference-library`, `https://lod.humanatlas.io/ref-organ/`, explicitly published under **`CC BY 4.0`**) is the sanctioned lawful upstream dataset scheduled for future cross-registration against our Blender 5.3 female pelvic cutaway once network import & OB-GYN clinical review occur.

## Clean-Room & Secondary Cross-Reference Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or **OpenStax *Anatomy and Physiology 2e* (`CC BY-NC-SA 4.0`)** illustrations were copied, ripped, extracted, traced, or redistributed (OpenStax 2e Ch. 27 consulted strictly for anatomical facts only).

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_reproductive_pelvis_not_for_official_exam_grading"`).
- **Reviewers Required:** Independent anatomist + urologist + obstetrician-gynecologist.
- **Checklist:** `docs/hq-anatomy-2026-11-23/reproductive-system/REPRODUCTIVE_PELVIS_MEDICAL_REVIEW_CHECKLIST.md`.
