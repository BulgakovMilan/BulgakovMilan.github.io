# Z-Anatomy Joints & Ligaments Geometry (`joints-zanatomy.glb`)

## Source & License

- **Upstream project:** [Z-Anatomy](https://www.z-anatomy.com/) ([GitHub repository](https://github.com/LluisV/Z-Anatomy), Gauthier Kervyn, Lluís Vinent Juanico, and contributors), based in part on **BodyParts3D / Anatomography** (© The Database Center for Life Science — DBCLS, <https://lifesciencedb.jp/bp3d/>; Mitsuhashi et al., *Nucleic Acids Research* 37 (2009), D782–D785, [DOI 10.1093/nar/gkn613](https://doi.org/10.1093/nar/gkn613), originally licensed under [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en)).
- **License of this asset:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/).
- **Pinned upstream commit:** `6c7f9016bd5899ac8edafd31b9900c151df42ed6`
- **Pinned FBX inputs:**
  - `Resources/Models/FBX/Joints100.fbx` — `9,804,796` bytes, SHA-256 `f4ba7a910cdaef99e31530f368628780d9f06b5d77853f8b721f47f67137e823`
  - `Resources/Models/FBX/SkeletalSystem100.fbx` — `41,339,660` bytes, SHA-256 `294a649765cd060a62a4095da2b9c8ef2d97769aa447e196448aa5f7d596dea`
- **Bundled GLB output:** `public/models/joints-zanatomy.glb` — `2,919,668` bytes, SHA-256 `e479848045124931c547505442628ce4178f5a88bb09cb697d85cdd6b3bf0d81` (`224,456` triangles simplified from `956,713` source triangles across `197` named meshes: `191` joint/ligament/capsule/cartilage structures and `6` skeletal context groups).
- **Machine-readable manifest:** [`joints-source-manifest.json`](./joints-source-manifest.json).

## Modifications & Packaging

Adapted from the OrganUI Z-Anatomy joints GLB build (`KHR_mesh_quantization` glTF 2.0):
- Selected capsules, ligaments, articular discs, menisci, labra, membranes, and intervertebral discs from `Joints100.fbx`, joining bilateral left/right source meshes into named anatomical structures; grouped cervical, thoracic, and lumbar intervertebral discs; excluded triradiate cartilage, nuclei pulposi, and Z-Anatomy cross-section helpers.
- Added skeletal context meshes from `SkeletalSystem100.fbx` grouped into six regional context meshes (excluding teeth, auditory ossicles, and nasal cartilages).
- Welded vertices, simplified meshes (`956,713` → `224,456` triangles), recentered and uniformly scaled coordinates, recomputed smooth normals, and quantized positions/normals (`KHR_mesh_quantization`). No anatomical sculpting or invented geometry was added.

## Honest Educational Limits & Non-Fabrication Notice

1. **Bilateral model halves (`Правая (срез)` / `Левая (срез)` / `Обе стороны`):** Many source meshes in `joints-zanatomy.glb` merge left and right anatomy into a single mesh in the right-handed (`det = +1`) Z-Anatomy coordinate system. The viewer's side selector (`negative` / `Правая (срез)` for `x <= 0`, `positive` / `Левая (срез)` for `x >= 0`, `both` / `Обе стороны`) applies a geometric spatial clipping plane along the model `x = 0` sagittal plane so learners can inspect one side without occlusion; this remains an educational slicing convention subject to independent medical expert review.
2. **No synthetic articular surface masks on BodyParts3D bones:** BodyParts3D articular bone surfaces (e.g., glenoid cavity, articular facets, joint line boundaries) are **NOT** fabricated with synthetic triangle masks. This Z-Anatomy pack is an independent assembly (`Joints100.fbx` + `SkeletalSystem100.fbx`) whose transparent bone context does **not** co-register with the BodyParts3D 4.0 / 4.3 bone models in `/studio/atlas` or individual osteology topics.
3. **Terminology & assessment boundaries:** Verified Russian/Latin terms follow Sapin/Bilich and FIPAT TA98 conventions where confirmed; specialized Z-Anatomy sub-structures without verified Sapin/TA98 equivalence are explicitly labeled as requiring editorial verification rather than guessing.
4. **Share-Alike & Non-Endorsement:** `joints-zanatomy.glb` and derivative screenshots/renders remain under **CC BY-SA 4.0**. Application source code remains independently licensed. Neither Z-Anatomy, OrganUI, DBCLS, nor MSU endorses this educational demonstration, and it is not a medical or diagnostic tool.
