# License & Provenance Notice — 4-Chamber Heart & 4 Valves Cutaway (`heart-4chamber-cutaway.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), inheriting the upstream license of BodyParts3D 4.0.
- **License URL:** https://creativecommons.org/licenses/by/4.0/

## Upstream Source Attribution
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **License of Upstream Source:** CC BY 4.0 (`public/atlas-full/ATTRIBUTION.md` / `public/models/atlas.json` / `public/models/body-8.bin`).
- **Original DBCLS Commercial License Audit Note (Mandatory prior to commercial release):** Upstream DBCLS originally publishes BodyParts3D under [CC BY-SA 2.1 Japan](https://lifesciencedb.jp/bp3d/info_en/license/index.html). Before any commercial monetization or closed-source redistribution, independently confirm the upstream DBCLS -> BodyParts3D 4.0 bundle relicensing chain and honor all attribution / ShareAlike obligations. This notice does not relicense unrelated application source code or referenced textbooks.
- **Included Source Mesh IDs (`v1` base: 23 verified cardiac + papillary muscle parts from `body-8.bin`; `HQ v2` shipped live model expands to 33 structures across 141 verified BodyParts3D 4.0 meshes — see Derivative Modifications below):**
  - Walls (3): `FJ2428` (`FMA13884` Wall of ventricle), `FJ2438` (`FMA9531` Wall of left atrium), `FJ2439` (`FMA9457` Wall of right atrium)
  - Cavities (4): `FJ2422` (`FMA9466` Cavity of left ventricle), `FJ2423` (`FMA9291` Cavity of right ventricle), `FJ2424` (`FMA11359` Cavity of right atrium), `FJ2425` (`FMA9465` Cavity of left atrium)
  - Papillary Muscles (5): `FJ2418` (`FMA7265` Anterolateral head of lateral papillary muscle of LV), `FJ2429` (`FMA7264` Lateral papillary muscle of LV), `FJ2419` (`FMA7260` Anterior papillary muscle of RV), `FJ2430` (`FMA7261` Posterior papillary muscle of RV), `FJ2437` (`FMA7262` Septal papillary muscle of RV)
  - Mitral Valve (2): `FJ2420` (`FMA7242` Anterior leaflet), `FJ2432` (`FMA7243` Posterior leaflet)
  - Tricuspid Valve (3): `FJ2421` (`FMA7238` Anterior leaflet), `FJ2433` (`FMA7239` Posterior leaflet), `FJ2436` (`FMA7240` Septal leaflet)
  - Aortic Valve (3): `FJ2435` (`FMA7253` Anterior cusp), `FJ2426` (`FMA7254` Left posterior cusp), `FJ2431` (`FMA7252` Right posterior cusp)
  - Pulmonary Valve (3): `FJ2417` (`FMA7247` Left anterior cusp), `FJ2434` (`FMA7249` Right anterior cusp), `FJ2427` (`FMA7250` Posterior cusp)
- **Excluded Misclassified Meshes:** Brain ventricles `FJ1730`, `FJ1731`, `FJ1752`, `FJ1767`, `FJ1814` (present in raw `cardiac` bucket of `atlas.json` due to substring `"ventricle"`) are strictly excluded.

## Derivative Modifications (Reproducible Pipeline)
- **Build Scripts:** `scripts/blender/build_heart_cutaway.py` (v1, 23 structures from `body-8.bin`) and `scripts/blender/build_heart_hq_v2.py` (HQ v2, 33 structures across 141 verified `BodyParts3D 4.0` meshes in `body-8.bin`, `body-9.bin`, `body-11.bin`, `body-13.bin`, and `body-14.bin`, ALL under **CC BY 4.0**; zero Z-Anatomy `CC BY-SA` meshes mixed in).
- **HQ v2 Expanded Verified BP3D 4.0 Chunks (all CC BY 4.0):**
  - `body-8.bin`: 23 base cardiac wall, cavity, valve leaflet/cusp, and papillary muscle meshes.
  - `body-9.bin`: Coronary arteries (`FJ2737` LCA + LAD/LCx branches, `FJ2723` RCA + PDA branches) and cardiac veins (`FJ2655` Coronary sinus + great/middle/small cardiac veins).
  - `body-11.bin`, `body-13.bin`, `body-14.bin`: Proximal ascending aorta & aortic arch (`FJ3413`, `FJ3411`), pulmonary trunk & pulmonary arteries (`FJ2966`, `FJ3019`, `FJ2924`), superior/inferior venae cavae (`FJ3645`, `FJ3441`), and 4 pulmonary veins.
  - **Original Blender 5.3 Clean-Room Sculpted Internal Relief (v2, `sourceId: null`):** `trabeculae-carneae` (incl. `trabecula septomarginalis`), branching `chordae-tendineae`, `fossa-ovalis` & `limbus`, `crista-terminalis-pectinati`, and posteromedial LV papillary head complement.
- **Blender Source:** `assets/blender/heart-4chamber-cutaway-v1.blend` (v1) / `assets/blender/heart-4chamber-cutaway-v2.blend` (target v2).
- **Modifications:**
  1. Vertex welding, degenerate face removal, consistent outward normal orientation, and topology audit.
  2. Coronal cutaway bisection (`Z = 0.036 m` for anterior walls, `Z = 0.025 m` for anterior cavity casts) creating toggleable anterior cutaway lid sub-meshes (`*__lid`) while leaving all 11 valve leaflets/cusps 100% uncut.
  3. Original procedural 512px PBR textures (striated myocardium, oxygenated/venous endocardium, pearlescent fibrous valve cusps) and 24-ray BVH baked ambient occlusion (`COLOR_0`).
  4. Surface-snapped 3D pin coordinates and Sapin/TA98 Russian + Latin educational metadata (`public/models/heart-4chamber-cutaway.json`).

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning or any other commercial atlas were used, inspected at binary level, extracted, or copied.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`).
- **Checklist:** `docs/benchmarks/anatomy-learning-2026-11-22/HEART_MEDICAL_REVIEW_CHECKLIST.md`.
