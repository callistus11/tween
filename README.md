# Tweentech — 3D Hero (Next.js + React Three Fiber)

## What's in here
- `components/SynergyMaterial.js` — the custom GLSL shader (noise-displaced geometry + fresnel color blend). This is the actual "cinematic 3D asset" — coded, not modeled in Blender.
- `components/Hero3D.js` — the R3F scene: the sphere, its wireframe "circuit" overlay, ambient particles, HDRI-style lighting via `@react-three/drei`'s `<Environment>`, mouse parallax, and a GSAP ScrollTrigger hook that unwinds the sphere's rotation as the page scrolls.
- `app/page.js` — example of mounting it in a Next.js App Router page, with SSR disabled (required — WebGL only exists in the browser).
- `package.json` — dependencies.

## Setup
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

## Why this approach instead of Blender
Blender produces static meshes you'd export (as .glb/.gltf) and load in. That's the right tool when you need a specific hand-modeled object — a product replica, a mascot, an architectural space. What you asked for — an abstract object that behaves like living data, reacting to scroll and cursor — is better built as **procedural geometry + shader code**, which is what this is. It's smaller (no asset file to load), infinitely tweakable by changing numbers instead of re-modeling, and it's the standard approach behind most "cinematic 3D" agency sites.

## On HDRI lighting
`<Environment preset="city" />` gives you real image-based lighting instantly, streamed from drei's CDN — this is genuine HDRI lighting, not a fake. Other built-in presets: `sunset`, `dawn`, `night`, `warehouse`, `forest`, `studio`. When you have brand-specific lighting in mind, you can swap in any CC0 `.hdr` file from polyhaven.com:
```jsx
<Environment files="/environments/your-custom.hdr" />
```

## Next steps to wire this into the full site
1. Port the remaining scroll scenes (2–11) from `tweentech-home.html` into JSX inside `app/page.js`, keeping the same GSAP `reveal-up` scroll-trigger pattern.
2. Consider adding a second, smaller instance of the Synergy Sphere (lower `uAmp`, slower rotation) as a background accent in the Proof & Trust and Closing scenes, so the 3D motif — like the 2D kente/circuit line motif before it — recurs as a signature thread through the whole site rather than a one-off hero moment.
3. Performance: on low-end devices, drop `dpr={[1,2]}` to a flat `1`, and/or reduce the icosahedron subdivision from `64` to `32` — the shader cost scales with vertex count.
