# Bones of the Hand (`Ossa manus`: Carpus, Metacarpus & Phalanges) HQ 3D Module — Source Provenance & License Notice

## Upstream Source & Strict License Isolation
- **Upstream geometry:** BodyParts3D / Anatomography 4.0 (Copyright © 2008 Database Center for Life Science, DBCLS; bundled via `https://github.com/Kevin-Mattheus-Moerman/BodyParts3D`), unpacked strictly from `public/models/skeleton.bin` (`8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`; metadata in `public/models/skeleton.json`).
- **Strict License Isolation Guarantee:** This module derives **100% exclusively** from `public/models/skeleton.bin` (declared **`CC BY 4.0`**) plus clean-room original Blender 5.3 sculpts (detailed below). **Zero** `public/models/wrist-hi.bin` (`CC BY-SA 2.1 Japan`, BodyParts3D 4.3, which also carries a `ΔZ ≈ -15.0 cm` coordinate shift) meshes and **zero** Z-Anatomy (`CC BY-SA 4.0`) meshes are mixed into `public/models/manus-ossa-hq.glb`.
- **License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) as declared in the bundled `public/models/skeleton.json`.
- **Original DBCLS License Audit Note (Mandatory prior to commercial release):** Upstream DBCLS originally publishes BodyParts3D under [CC BY-SA 2.1 Japan](https://lifesciencedb.jp/bp3d/info_en/license/index.html) (checked `2026-11-23`). Before any commercial monetization or closed-source redistribution, confirm the upstream DBCLS -> BodyParts3D 4.0 bundle relicensing chain and honor all attribution/ShareAlike obligations. This notice does not relicense unrelated application source code or referenced textbooks.

## Explicit 54-Bone Bilateral Whitelist & 4-Entry Upstream Anomaly Exclusion Guard
To guarantee 100% pure osteological provenance and eliminate upstream metadata anomalies discovered on disk during audit, `scripts/blender/build_manus_ossa_hq.py` loads **ONLY** an explicit hardcoded whitelist of **54 bilateral hand bones (`27` Right + `27` Left, zero side mirroring)**:
- **Carpus — Proximal Row (`8` bones, radial → ulnar):**
  - `Os scaphoideum`: R `FJ3383` (`FMA24435`), L `FJ3278` (`FMA24436`)
  - `Os lunatum`: R `FJ3374` (`FMA24437`), L `FJ3268` (`FMA24438`)
  - `Os triquetrum`: R `FJ3390` (`FMA24439`), L `FJ3285` (`FMA24440`)
  - `Os pisiforme`: R `FJ3382` (`FMA24441`), L `FJ3276` (`FMA24442`)
- **Carpus — Distal Row (`8` bones, radial → ulnar):**
  - `Os trapezium`: R `FJ3388` (`FMA24443`), L `FJ3283` (`FMA24444`)
  - `Os trapezoideum`: R `FJ3389` (`FMA23725`), L `FJ3284` (`FMA24445`)
  - `Os capitatum`: R `FJ3361` (`FMA24446`), L `FJ3257` (`FMA24447`)
  - `Os hamatum`: R `FJ3367` (`FMA24448`), L `FJ3261` (`FMA24449`)
- **Metacarpus I–V (`10` bones):**
  - Right MC I–V: `FJ3350` (`FMA24464`), `FJ3352` (`FMA24466`), `FJ3354` (`FMA24468`), `FJ3356` (`FMA24470`), `FJ3358` (`FMA24472`)
  - Left MC I–V: `FJ3240` (`FMA24465`), `FJ3243` (`FMA24467`), `FJ3246` (`FMA24469`), `FJ3249` (`FMA24471`), `FJ3252` (`FMA24473`)
- **Phalanges (`28` bones; thumb `Pollex` has strictly 2 phalanges — proximal & distal):**
  - Proximal Phalanges I–V (`10`): R `FJ3327`, `FJ3322`, `FJ3325`, `FJ3326`, `FJ3323`; L `FJ3318`, `FJ3313`, `FJ3316`, `FJ3317`, `FJ3314`
  - Middle Phalanges II–V (`8`): R `FJ3303`, `FJ3306`, `FJ3292`, `FJ3304`; L `FJ3296`, `FJ3299`, `FJ3291`, `FJ3297`
  - Distal Phalanges I–V (`10`): R `FJ3198`, `FJ3193`, `FJ3196`, `FJ3197`, `FJ3194`; L `FJ3188`, `FJ3183`, `FJ3186`, `FJ3187`, `FJ3184`

**Explicitly Excluded Upstream Anomaly IDs (`4` IDs verified blocked by code & automated tests):**
- `FJ1471` (`FMA40120`) & `FJ1471M` (`FMA40121`) — `Flexor retinaculum of right/left wrist`, misclassified under `system: "sensory"` in `public/models/atlas.json` (excluded; replaced by clean-room original Blender 5.3 X-Ray `Retinaculum flexorum` roof bridge).
- `FJ1469` (`FMA37389`) & `FJ1469M` (`FMA37388`) — `Left/Right flexor pollicis brevis`, which carry swapped Left/Right names relative to TARO X-coordinates in `public/models/atlas.json` (strictly excluded from osteology).

## Derivative Files, Clean-Room Original Blender 5.3 Sculpt Disclosure & Summary of Changes
Authored reproducibly in Blender 5.3 via `scripts/blender/build_manus_ossa_hq.py`:
- `public/models/manus-ossa-hq.glb` — glTF 2.0 binary containing all 54 articulated bilateral hand bones upgraded from coarse BodyParts3D 4.0 shells (`112–610` tris/bone) to HQ watertight manifold relief (`~110k–125k` tris/hand across 27 bones: sculpted `Hamulus ossis hamati`, `Tuberculum ossis scaphoidei`, `Tuberculum ossis trapezii` + FCR groove, ~45° pronated glossy hyaline CMC-1 saddle, forked MC II base, dorsal-radial MC III `Processus styloideus`, bicondylar `Trochleae`, biconcave middle-phalanx bases, and rough horseshoe `Tuberositas phalangis distalis`), protected by a dual pre- and post-decimation `KDTree` + 1-ring smoothed BVH thin-wall guard (`>= 1.4 mm` across `Hamulus`, carpal waists, metacarpals, and distal tufts), isotropic `1024px` cortical/periosteal/hyaline-cartilage PBR, 24-ray BVH crevice AO (`COLOR_0`), and zero-seam welded-normal polygonal submeshes across all 14 Sapin/TA98 landmarks.
- **Clean-Room Original Blender 5.3 Sculpts & X-Ray Guides (honestly tagged `provenance: "original_blender_53_hq_sculpt"`, `sourceId: null`, `license: "CC BY 4.0"` — ZERO upstream `skeleton.bin` meshes exist for these structures):**
  - Translucent `Canalis carpi` roof bridge (`manus_guide_{R,L}__retinaculum_flexorum_bridge`) spanning `Eminentia carpi radialis` ↔ `Eminentia carpi ulnaris`
  - `N. medianus` carpal tunnel trajectory + recurrent thenar & digital branches (`manus_guide_{R,L}__canalis_carpi_medianus`)
  - Guyon's canal (`Canalis ulnaris`) `N. ulnaris` trajectory superficial to the retinaculum between `Os pisiforme` & `Hamulus` with its deep motor branch hooking around `Hamulus ossis hamati` (`manus_guide_{R,L}__canalis_guyon_ulnaris`)
  - Constant paired palmar thumb MCP sesamoids (`manus_sesamoid_{R,L}__os_sesamoideum_radiale`, `manus_sesamoid_{R,L}__os_sesamoideum_ulnare`)
- `public/models/manus-ossa-hq.json` — structured 14-landmark manifest, dual-BVH topology report across all 54 bones, surface-snapped 3D pin coordinates/normals, SHA-256 lock, and review status.
- `assets/blender/manus-ossa-hq-v1.blend` — reproducible Blender 5.3 source file with packed `1024px` procedural PBR textures.
- `docs/hq-anatomy-2026-11-23/manus-ossa/REF_DOSSIER.md` & `docs/hq-anatomy-2026-11-23/manus-ossa/MANUS_OSSA_MEDICAL_REVIEW_CHECKLIST.md`.

## Clean-Room Declaration
- 0% proprietary meshes, textures, shaders, labels, screenshots, or question banks from Anatomy Learning or any commercial anatomy application were copied, extracted, or redistributed.
- All osteological nomenclature and clinical/biomechanical facts were cross-verified against M. R. Sapin Normal Human Anatomy (`TA98`), NLM Visible Human Project (`https://www.nlm.nih.gov/research/visible/index.html` — confirm NLM Visible Human Data License attribution clauses prior to commercial distribution), and OpenStax *Anatomy and Physiology 2e* Ch. 8.2 (`https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb`, **CC BY-NC-SA 4.0** — strictly text-facts-only study; **ZERO** OpenStax NC-SA illustrations copied or traced).

## Medical Verification Gate (Mandatory Disclaimer — NOT YET VERIFIED)
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_polygonal_zones_not_for_automated_grading"`).
- This asset has **NOT** yet completed independent specialist medical verification. All 14 polygonal landmark zones, Carpal Tunnel & Guyon's Canal X-Ray guides, and thumb MCP sesamoids are provisional educational visualizations strictly excluded from automated exam grading until independently reviewed and signed off by an anatomist / hand surgeon against `docs/hq-anatomy-2026-11-23/manus-ossa/MANUS_OSSA_MEDICAL_REVIEW_CHECKLIST.md`.
