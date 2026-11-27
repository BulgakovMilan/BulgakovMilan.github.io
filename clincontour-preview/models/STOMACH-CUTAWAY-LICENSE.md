# License & Provenance Notice — Frontal Stomach Mucosal Cutaway & Pancreatobiliary Context HQ v1 (`stomach-hq-cutaway.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the bundled license of `public/models/atlas.json` and `public/models/body-{7,9,11,13,14}.bin` for all derivative meshes and applying CC BY 4.0 to the combined model, original Blender 5.3 internal anatomical sculpts, and procedural `1024px` PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json`) declares `CC BY 4.0`. Before commercial monetization or redistribution outside non-commercial educational evaluation, verify the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations. Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Chunks (all 5 chunks SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-7.bin` — `4,006,940` bytes, SHA-256 `06340f48478eb989cec117a558290c0cd54eeead9641b565cbb8aab255b4e56b`
  - `public/models/body-9.bin` — `4,018,260` bytes, SHA-256 `0aa8aa09a379a2d759872659a2ef68fc4510ee37e435c4ebc63ee679722a4547`
  - `public/models/body-11.bin` — `4,037,528` bytes, SHA-256 `e8c1afe7f30fe710ad164ec9cd2287a32881606e7eb590af47d76b3f84405027`
  - `public/models/body-13.bin` — `4,004,548` bytes, SHA-256 `4c51b6be85d5b705d2b52b79b9ad1cdae0b65ad03c9402a2f2673c7633fd94f3`
  - `public/models/body-14.bin` — `2,300,452` bytes, SHA-256 `58604526a0cd9e7dca4d8587cd9a42f9dd03ec6c4ebbc22a9bf017b31246f7e7`
- **Included Source Mesh IDs (10 core upper-GI/pancreatobiliary meshes grouped into 13 pickable derivative structures + 8 vascular spatial context meshes):**
  - **From `public/models/body-9.bin` (3 core visceral meshes → 10 pickable derivative structures):**
    - Stomach (`FJ2564`, `FMA7148`, `digestive` — `852` raw verts / `1,686` raw tris): Catmull-Clark level-2 subdivided, obliquely bisected along its physiological anteroposterior midline into 8 pickable Sapin anatomical parts/walls (`stomach__pars_cardiaca`, `stomach__fundus_gastricus`, `stomach__corpus_gastricum`, `stomach__pars_pylorica_antrum`, `stomach__canalis_pyloricus`, `stomach__curvatura_minor_incisura`, `stomach__curvatura_major`, plus `stomach__tunica_serosa_muscularis` cutaway wall rim and toggleable anterior cutaway lid `stomach__tunica_serosa_muscularis__lid`).
    - Esophagus (`FJ2563`, `FMA7131`, `digestive` — `173` raw verts / `296` raw tris): Subdivided and trimmed cleanly to the distal thoracic/abdominal segment (`Y <= 1.255 m`) entering the cardia (`stomach__esophagus_abdominalis`).
    - Duodenum (`FJ2573`, `FMA7206`, `digestive` — `883` raw verts / `1,678` raw tris): Subdivided C-loop with a toggleable anterior cutaway window over `Pars descendens duodeni` (`stomach__duodenum_cutaway` + `stomach__duodenum_cutaway__lid`) and internal Blender 5.3 sculpted circular folds (`Plicae circulares` of Kerckring).
  - **From `public/models/body-7.bin` (2 core pancreatic meshes + 1 portal context mesh):**
    - Pancreas (`FJ1895`, `FMA7198`, `digestive` — `1,276` raw verts / `2,534` raw tris): Subdivided yellowish lobulated gland (`stomach__pancreas`) with a shallow sculpted anterior dissection groove revealing `Ductus pancreaticus`.
    - Pancreatic duct (`FJ1896`, `FMA10419`, `digestive` — `2,745` raw verts / `1,816` raw tris): Watertight tubular reconstruction traced directly along the verified 3D path of `FJ1896` from tail through body/neck/head into `Papilla duodeni major` (`stomach__ductus_pancreaticus`).
    - Hepatic portal vein (`FJ1853`, `FMA50735`, `venous` — `396` raw verts / `788` raw tris): Included in non-quiz `stomach__vascular_context`.
  - **From `public/models/body-11.bin` (5 core extrahepatic biliary meshes + 2 hepatic arterial context meshes):**
    - Gallbladder & Extrahepatic Biliary Tree (`stomach__biliary_tree_gallbladder`): `FJ2817` (`FMA7202` — Gallbladder), `FJ3080` (`FMA14539` — Cystic duct), `FJ3079` (`FMA14668` — Common hepatic duct + continuous distal `Ductus choledochus` extending below the cystic duct junction `Y = 1.1620 m` down to `Y = 1.0977 m` inside `Pars descendens duodeni`), `FJ3096` (`FMA14670` — Left hepatic duct), and `FJ3123` (`FMA14669` — Right hepatic duct).
    - Common hepatic artery (`FJ3078`, `FMA14771`) & Hepatic artery proper (`FJ3081`, `FMA14772`): Included in non-quiz `stomach__vascular_context`.
  - **From `public/models/body-13.bin` (2 celiac/gastroduodenal vascular context meshes → `stomach__vascular_context`):**
    - Celiac trunk (`FJ3421`, `FMA14812`) & Trunk of gastroduodenal artery (`FJ3432`, `FMA76574`).
  - **From `public/models/body-14.bin` (3 gastric/splenic arterial context meshes → `stomach__vascular_context`):**
    - Left gastric artery (`FJ3499`, `FMA14768`), Right gastric artery (`FJ3594`, `FMA14776`), & Splenic artery (`FJ3640`, `FMA14773`).

## Explicit Provenance Separation — Original Blender 5.3 Internal Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 provides only an exterior hollow silhouette for `FJ2564` (`Stomach`) and `FJ2573` (`Duodenum`) with **zero internal gastric mucosal folds, zero layered wall histology, zero pyloric sphincter ring, zero duodenal circular folds, and zero major duodenal papilla**, the following 5 internal cutaway structures (tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) plus hybrid cutaway wall/fold reliefs are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), strictly BVH-clamped inside the verified lumens of `FJ2564` and `FJ2573`:
1. `stomach__plicae_gastricae_magenstrasse` — 4 continuous longitudinal mucosal folds along `Curvatura minor` (`Canalis gastricus` / *дорожка желудка*), BVH-clamped to the inner mucosal wall of `FJ2564`.
2. `stomach__plicae_gastricae_rugae` — Organic winding, meandering, anastomosing mucosal folds (`Plicae gastricae`) across `Fundus gastricus`, `Corpus gastricum`, and proximal `Antrum pyloricum`, BVH-clamped strictly inside the `FJ2564` inner lumen with zero floating tubes or posterior serosal poke-through.
3. `stomach__musculus_sphincter_pylori` — Thickened annular circular smooth-muscle sphincter cushion & narrowed `Ostium pyloricum` anchored at the verified `FJ2564`↔`FJ2573` gastroduodenal junction.
4. `stomach__ostium_cardiacum` — Sculpted esophagogastric cardiac orifice, scalloped Z-line mucosal transition, and `Plica cardiaca` / `Incisura cardiaca` anchored at the verified `FJ2563`↔`FJ2564` junction.
5. `stomach__papilla_duodeni_major` — Major duodenal papilla of Vater (`Ampulla hepatopancreatica`) with longitudinal fold (`Plica longitudinalis duodeni`) seated at the verified confluence of `FJ3079` and `FJ1896` on the posteromedial wall of `Pars descendens duodeni` (`FJ2573`).
6. Hybrid cutaway reliefs disclosed on derivative meshes: 3-layer wall cutaway rim (`Tunica serosa`, `Stratum longitudinale`, `Stratum circulare`, `Fibrae obliquae`) around the `FJ2564` cutaway opening on `stomach__tunica_serosa_muscularis`, and crescentic `Plicae circulares` of Kerckring inside the `FJ2573` cutaway window on `stomach__duodenum_cutaway`.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_stomach_cutaway_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/digestive-system/STOMACH_MEDICAL_REVIEW_CHECKLIST.md`.
