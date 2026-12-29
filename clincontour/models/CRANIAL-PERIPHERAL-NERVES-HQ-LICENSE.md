# License & Provenance Notice — Cranial Nerves I–XII & Brachial Plexus HQ (`cranial-peripheral-nerves-hq.glb`)

## License
- **Derivative License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**), matching the declared license of `public/models/atlas.json`, `public/models/skeleton.json`, `public/models/body-{0,6}.bin`, and `public/models/skeleton.bin` for all derivative meshes and applying CC BY 4.0 to the combined model, original Blender 5.3 anatomical nerve/ganglion sculpts, and procedural `1024px` fibrous epineurium PBR textures.
- **License URL:** https://creativecommons.org/licenses/by/4.0/
- **Strict License Isolation Firewall:** **Zero `CC BY-SA 4.0` Z-Anatomy meshes are mixed into this GLB.** Every non-BP3D cranial nerve, brachial plexus branch, and cervical sympathetic ganglion in this asset is 100% original clean-room Blender 5.3 educational geometry authored specifically for ClinContour (`03-Anatomy`).
- **Upstream Commercial-Distribution Audit Note:** Upstream DBCLS BodyParts3D / Anatomography originally publishes source meshes under **CC BY-SA 2.1 Japan** (`https://creativecommons.org/licenses/by-sa/2.1/jp/`, `https://lifesciencedb.jp/bp3d/info_en/license/index.html`), whereas the bundled repository mirror (`public/models/atlas.json` & `public/models/skeleton.json`) declares `CC BY 4.0`. Before commercial monetization or external commercial redistribution, confirm the upstream DBCLS relicensing chain or comply with `CC BY-SA 2.1 Japan` share-alike obligations.

## Upstream Source Attribution (`geometryOrigin: "bodyparts3d_4_0_derivative"`)
- **Source Dataset:** BodyParts3D / Anatomography 4.0 — Database Center for Life Science (**DBCLS**), Japan.
- **Verified Binary Files (all 3 binary files SHA-256 verified directly on disk and re-verified at Blender build runtime):**
  - `public/models/body-0.bin` — `4,019,496` bytes, SHA-256 `b33b2b5aac20f35fbf6871f916607bf3c4d386321c8c0fdadcca6b5d24e3641e` (**all `34` orbital CN II–V1 & `Ganglion ciliare` meshes**)
  - `public/models/body-6.bin` — `4,035,584` bytes, SHA-256 `1c98dae807210cc51a4abc806134727c9544155cad0cc328cf2e1ae1f954d3ff` (**`6` intracranial optic pathway meshes + `10` brainstem context anchor meshes**)
  - `public/models/skeleton.bin` — `8,183,240` bytes, SHA-256 `3ce4f466afaf459f3362bb12036075d6151b769e34ad9c820c8b99ae00768c52` (**`5` skull-base foramina bones + `14` C5–T2 & right upper-limb osteology anchor bones; zero non-bone anomalies included**)

### Included BP3D 4.0 Cranial Nerve & Ganglion Source IDs (`40` disk-verified meshes → `4` pickable derivative structures)
1. **CN II (`pns__cn_ii_opticus`, `8` meshes):**
   - Orbital (`body-0.bin`): `FJ1364` (`FMA50875` Right optic nerve), `FJ1313` (`FMA50878` Left optic nerve)
   - Intracranial (`body-6.bin`): `FJ1819` (`FMA50875` Right optic nerve), `FJ1772` (`FMA50878` Left optic nerve), `FJ1818` (`FMA62045` Optic chiasm R), `FJ1771` (`FMA62045` Optic chiasm L), `FJ1820` (`FMA62382` Right optic tract), `FJ1773` (`FMA67936` Left optic tract)
2. **CN III (`pns__cn_iii_oculomotorius`, `6` BP3D meshes + disclosed Blender 5.3 sculpted cisternal trunk):**
   - Orbital (`body-0.bin`): `FJ1372` (`FMA52574` Superior branch R), `FJ1344` (`FMA52576` Inferior branch R), `FJ1321` (`FMA52575` Superior branch L), `FJ1293` (`FMA52577` Inferior branch L), `FJ1339` (`FMA53549` Right ciliary ganglion), `FJ1288` (`FMA53550` Left ciliary ganglion)
3. **CN IV (`pns__cn_iv_trochlearis`, `2` BP3D meshes + disclosed Blender 5.3 sculpted dorsal collicular exit arc):**
   - Orbital/cisternal (`body-0.bin`): `FJ1381` (`FMA50881` Right trochlear nerve), `FJ1330` (`FMA50882` Left trochlear nerve)
4. **CN V (`pns__cn_v_trigeminus`, `24` BP3D `V1` orbital meshes + disclosed Blender 5.3 sculpted pontine roots, `Ganglion trigeminale`, `V2` & `V3`):**
   - Orbital `V1` (`body-0.bin`): `FJ1363` (`FMA52622` R ophthalmic), `FJ1312` (`FMA52623` L ophthalmic), `FJ1341` (`FMA52639` R frontal), `FJ1290` (`FMA52640` L frontal), `FJ1376` (`FMA52656` R supra-orbital), `FJ1325` (`FMA52657` L supra-orbital), `FJ1377` (`FMA52643` R supratrochlear), `FJ1326` (`FMA52644` L supratrochlear), `FJ1351` (`FMA52629` R lacrimal), `FJ1300` (`FMA52630` L lacrimal), `FJ1361` (`FMA52669` R nasociliary), `FJ1310` (`FMA52670` L nasociliary), `FJ1362` (`FMA52673` R communicating br. to ciliary ganglion), `FJ1311` (`FMA52674` L communicating br. to ciliary ganglion), `FJ1333` (`FMA52676` R anterior ethmoidal), `FJ1283` (`FMA52677` L anterior ethmoidal), `FJ1366` (`FMA52715` R posterior ethmoidal), `FJ1315` (`FMA52716` L posterior ethmoidal), `FJ1347` (`FMA52698` R infratrochlear), `FJ1296` (`FMA52699` L infratrochlear), `FJ1369` (`FMA82734` R long ciliary), `FJ1318` (`FMA82735` L long ciliary), `FJ1370` (`FMA7041` R short ciliary), `FJ1319` (`FMA7041` L short ciliary)

### Included BP3D 4.0 Translucent X-Ray Context Anchor IDs (`29` disk-verified meshes → `3` non-pickable context meshes)
- **Brainstem context (`pns_ctx__brainstem_anchor`, `body-6.bin`, `10` meshes):** `FJ1817`/`FJ1770` (`FMA61993` Midbrain R/L), `FJ1821`/`FJ1774` (`FMA62394` Cerebral peduncles R/L), `FJ1810`/`FJ1762` (`FMA73434`/`FMA73435` Inferior colliculi R/L), `FJ1822`/`FJ1775` (`FMA67943` Pons R/L), `FJ1831`/`FJ1769` (`FMA62004` Medulla oblongata R/L).
- **Skull-base foramina context (`pns_ctx__skull_base_anchor`, `skeleton.bin`, `5` clean bones):** `FJ3199` (`FMA52740` Ethmoid), `FJ3394` (`FMA52736` Sphenoid), `FJ3386` (`FMA52738` Right temporal), `FJ3281` (`FMA52739` Left temporal), `FJ3309` (`FMA52735` Occipital).
- **Cervical-thoracic & right upper-limb osteology context (`pns_ctx__cervical_limb_anchor`, `skeleton.bin`, `14` clean bones):** `FJ3167` (`FMA12523` C5), `FJ3170` (`FMA12524` C6), `FJ3172` (`FMA12525` C7), `FJ3158` (`FMA9165` T1), `FJ3160` (`FMA9187` T2), `FJ3334` (`FMA7857` Right 1st rib), `FJ3362` (`FMA13322` Right clavicle), `FJ3384` (`FMA13395` Right scapula), `FJ3368` (`FMA23130` Right humerus), `FJ3349` (`FMA23464` Right radius), `FJ3391` (`FMA23467` Right ulna), `FJ3361` (`FMA24446` Right capitate), `FJ3382` (`FMA24441` Right pisiform), `FJ3383` (`FMA24435` Right scaphoid).

## Explicit Provenance Separation — Original Blender 5.3 Anatomical Sculpt (`geometryOrigin: "original_blender_53_anatomical_sculpt"`)
Because BodyParts3D 4.0 (`public/models/atlas.json`) contains **`0` meshes** for `CN I`, `CN V` ganglion/`V2`/`V3`, `CN VI`, `CN VII–XII`, `Plexus brachialis`, and `Truncus sympathicus`, the following **16 structures** (honestly tagged `geometryOrigin: "original_blender_53_anatomical_sculpt"` with `sourceIds: []` and `conceptId: null`) — plus the disclosed cisternal/dorsal/ganglion sculpt extensions on `CN III`, `CN IV`, and `CN V` — are **100% original procedural educational geometry** authored in Blender 5.3 for ClinContour (`03-Anatomy`), strictly anchored to real BP3D brainstem, skull-base, vascular (`FJ3579`/`FJ3411`/`FJ2268`), and C5–T1 skeletal bounds:
1. `pns__cn_i_olfactorius` — Bilateral `Bulbus/Tractus/Fila olfactoria` over `Lamina cribrosa` (`FJ3199`).
2. `pns__cn_vi_abducens` — Bilateral `N. abducens` from pontomedullary junction along clivus/cavernous sinus through `Fissura orbitalis superior`.
3. `pns__cn_vii_facialis` — Bilateral `N. facialis` via `Meatus acusticus internus`, `Canalis facialis` (`Ganglion geniculi`), `Chorda tympani`, `Foramen stylomastoideum`, and 5 parotid facial branches.
4. `pns__cn_viii_vestibulocochlearis` — Bilateral `N. vestibulocochlearis` at CPA and `Meatus acusticus internus`.
5. `pns__cn_ix_glossopharyngeus` — Bilateral `N. glossopharyngeus` via `Foramen jugulare` + `Ganglion oticum`.
6. `pns__cn_x_vagus` — Bilateral `N. vagus`, `Ganglion nodosum`, and asymmetric `Nn. laryngei recurrentes` (right under right subclavian artery `FJ3579`, left under aortic arch `FJ3411`).
7. `pns__cn_xi_accessorius` — Bilateral `N. accessorius` (spinal root ascending via `Foramen magnum`, exiting `Foramen jugulare` to SCM & trapezius).
8. `pns__cn_xii_hypoglossus` — Bilateral `N. hypoglossus` from preolivary sulcus via `Canalis nervi hypoglossi` to tongue floor.
9. `pns__plexus_brachialis_roots_trunks` — Right `C5–T1` ventral rami through `Spatium interscalenum` over 1st rib (`FJ3334`) → 3 trunks → 6 divisions behind clavicle (`FJ3362`).
10. `pns__plexus_brachialis_cords` — `Fasciculus lateralis`, `medialis`, and `posterior` around `A. axillaris` (`FJ2268`).
11. `pns__nervus_axillaris` — Posterior cord through `Foramen quadrilaterum` wrapping surgical neck of humerus (`FJ3368`).
12. `pns__nervus_musculocutaneus` — Lateral cord piercing `M. coracobrachialis` to lateral anterior arm & forearm.
13. `pns__nervus_radialis` — Posterior cord spiraling through `Sulcus nervi radialis` on humerus (`FJ3368`) → `R. profundus` (PIN) & `R. superficialis`.
14. `pns__nervus_medianus` — Lateral + medial cord "M" union → cubital fossa → midline forearm → `Canalis carpi` (`FJ3361`/`FJ3383`).
15. `pns__nervus_ulnaris` — Medial cord → `Sulcus nervi ulnaris` behind medial epicondyle → Guyon's canal beside `Pisiform` (`FJ3382`).
16. `pns__truncus_sympathicus_ganglion_stellatum` — Bilateral `Truncus sympathicus cervicalis` (C1–T3), `Ganglion cervicale superius/medium`, prominent `Ganglion cervicothoracicum (stellatum)`, and `Ansa subclavia`.

## Clean-Room Declaration
- 0% commercial or proprietary assets from Anatomy Learning, Visible Body, Complete Anatomy, Netter, Sobotta, Prometheus, or OpenStax `CC BY-NC-SA 4.0` illustrations were copied, ripped, extracted, traced, or redistributed.
- 0% `CC BY-SA 4.0` Z-Anatomy binary meshes were imported or blended into this `CC BY 4.0` asset.

## Medical Review Status
- **Status:** `expert_medical_review_pending` (`gradingEligible: false`, `annotationStatus: "provisional_pns_nerves_not_for_official_exam_grading"`).
- **Checklist:** `docs/hq-anatomy-2026-11-23/cranial-peripheral-nerves/CRANIAL_PERIPHERAL_NERVES_MEDICAL_REVIEW_CHECKLIST.md`.
