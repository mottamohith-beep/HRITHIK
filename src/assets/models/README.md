# Replaceable 3D Models (Blender GLB / GLTF)

This project renders detailed procedural Three.js geometry out of the box so every scene works immediately without external binary dependencies.

To upgrade any focal asset with a custom Blender `.glb` model:
1. Export your Blender asset as `.glb` (Draco-compressed or standard glTF 2.0, Y-up, meters scale).
2. Place the `.glb` file inside `public/models/` using the expected filename from `src/assets/models/modelRegistry.js`:
   - `public/models/palace.glb`
   - `public/models/entrance.glb`
   - `public/models/mandap.glb`
   - `public/models/couple.glb`
   - `public/models/lotus.glb`
3. Toggle the corresponding `enabled: true` flag in `src/assets/models/modelRegistry.js`.
