# License & Provenance Notice — External, Middle & Inner Ear HQ (`ear-vestibulocochlear-hq.glb`)

## License
- **Derivative & Combined Asset License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/skeleton.json` and `public/models/skeleton.bin` for the right temporal bone anatomical context shell (`FJ3386`) and applying **CC BY 4.0** to all 20 original Blender 5.3 anatomical ear sculpts and procedural `1024px` PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Strict License Isolation Firewall:** **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.** Every external, middle, and inner ear structure (auditory ossicles, tympanic membrane, 6-walled cutaway tympanic cavity, tympanic muscles, Eustachian tube, mastoid air cells, vestibule/utricle/saccule, 3 orthogonal semicircular canals, 2.5-turn cutaway cochlea, cochlear duct/Organ of Corti, oval/round windows, internal acoustic meatus, CN VIII, and CN VII + chorda tympani) is 100% original clean-room Blender 5.3 educational geometry authored specifically for ClinContour (`03-Anatomy`).
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/skeleton.json` & `public/models/skeleton.bin`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary File (SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/skeleton.bin` — `8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52`
- **Included Verified BP3D 4.0 Context Mesh (`1` non-pickable X-Ray petrous context shell):**
  - `ear_ctx__temporal_bone_fj3386` ← **`FJ3386`** (`FMA52738`, *Right temporal bone*; `skeleton.bin` offsets `positions: 7792196`, `normals: 7815908`, `indices: 7827764`, `vertexCount: 1976`, `indexCount: 8718` / `2,906` raw triangles).

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Direct disk audit of `public/models/atlas.json` (`2,234` meshes, SHA-256 `c359f4bcd2cba90b7411d66d5e9fc04dc81294d46cd5c1e8b212c824f2e5bbee`) and `public/models/skeleton.json` (`296` meshes) confirms that BodyParts3D 4.0 contains **`0` meshes** for the tympanic membrane, auditory ossicles, tympanic cavity walls, tympanic muscles, auditory tube, mastoid air cells, bony/membranous labyrinth, cochlea, semicircular canals, CN VII, or CN VIII (and only a coarse 415-vertex outer pinna shell `FJ2811` in `body-10.bin` without a meatal lumen, which is NOT imported into this GLB).

Accordingly, all **20 pickable ear structures** below are honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`, strictly co-registered inside real `FJ3386` petrous pyramid coordinates:
1. `ear__meatus_acusticus_externus` — Cutaway cartilaginous + osseous `Meatus acusticus externus`.
2. `ear__membrana_tympani` — `~55°` tilted translucent fibrous `Membrana tympani` (`Pars tensa`, `Pars flaccida`, `Umbo`).
3. `ear__cavitas_tympani_6_walls` (+ cutaway lid `ear__cavitas_tympani_6_walls__lid`) — Sculpted 6-walled `Cavitas tympani` with `Promontorium` and `Eminentia pyramidalis`.
4. `ear__malleus` — `Malleus` (`Caput`, saddle articular facet, `Collum`, `Manubrium`, anterior/lateral processes).
5. `ear__incus` — `Incus` (`Corpus`, `Crus breve`, `Crus longum`, `Processus lenticularis`).
6. `ear__stapes` — `Stapes` (`Caput`, `Collum`, anterior/posterior crura, `Basis stapedis` seated in `Fenestra vestibuli`).
7. `ear__musculus_tensor_tympani` — `M. tensor tympani` (CN V3) bending around `Processus cochleariformis` to `Manubrium mallei`.
8. `ear__musculus_stapedius` — `M. stapedius` (CN VII) emerging from `Eminentia pyramidalis` to `Collum stapedis`.
9. `ear__tuba_auditiva` — Cutaway bony + fibrocartilaginous `Tuba auditiva` (Eustachian tube).
10. `ear__antrum_et_cellulae_mastoideae` — `Aditus ad antrum`, `Antrum mastoideum`, and honeycomb `Cellulae mastoideae`.
11. `ear__vestibulum_utriculus_sacculus` — Cutaway `Vestibulum` revealing membranous `Utriculus` and `Sacculus`.
12. `ear__canalis_semicircularis_anterior` — Orthogonal `Canalis semicircularis anterior` under `Eminentia arcuata` + ampulla.
13. `ear__canalis_semicircularis_posterior` — Orthogonal `Canalis semicircularis posterior` + shared `Crus osseum commune` + ampulla.
14. `ear__canalis_semicircularis_lateralis` — Orthogonal `Canalis semicircularis lateralis` (`+30°` anterior elevation) + ampulla.
15. `ear__cochlea_ossea_2_5_turns` (+ cutaway lid `ear__cochlea_ossea_2_5_turns__lid`) — `2.5`-turn `Cochlea ossea`, `Modiolus`, `Scala vestibuli`, `Scala tympani`, and `Helicotrema`.
16. `ear__ductus_cochlearis_organum_spirale` — `2.5`-turn membranous `Ductus cochlearis` (`Scala media`) and `Organum spirale` (Corti).
17. `ear__fenestra_vestibuli_et_cochleae` — Oval `Fenestra vestibuli` and round `Fenestra cochleae` with `Membrana tympani secundaria`.
18. `ear__meatus_acusticus_internus` — Cutaway `Meatus acusticus internus` with `Fundus` and `Crista transversa`.
19. `ear__nervus_vestibulocochlearis_cn8` — `Nervus vestibulocochlearis` (CN VIII) splitting into cochlear and vestibular branches.
20. `ear__nervus_facialis_et_chorda_tympani` — 3-segment intrapetrous `Nervus facialis` (CN VII), `Ganglion geniculi`, and `Chorda tympani` passing between `Manubrium mallei` and `Crus longum incudis`.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed.
- 0% `CC BY-SA 4.0` Z-Anatomy binary meshes were imported or blended into this `CC BY 4.0` asset.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_ear_vestibulocochlear_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/ear-vestibulocochlear/EAR_MEDICAL_REVIEW_CHECKLIST.md`.
