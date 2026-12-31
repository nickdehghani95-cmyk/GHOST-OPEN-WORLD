# NEON CRIME: OPEN CITY

An original, mobile-first 3D open-city driving prototype built with Three.js and WebGL 2.

## Current playable slice
- Procedurally generated coastal city grid, waterfront, roads, street lights and tower blocks.
- Third-person follow camera and a drivable fictional sports car.
- Keyboard and touch controls; landscape-first mobile HUD.
- PBR materials, ACES tone mapping, soft shadows, fog, environment lighting and restrained bloom.
- One reachable exploration objective with a completion reward.
- Adaptive pixel ratio for mobile GPUs.

## Run locally
```bash
npm install
npm run dev
```
Open the Vite URL in a WebGL 2 capable browser. Build with `npm run build`.

## Android APK
GitHub Actions builds a debug APK on pushes to `main` and manual workflow dispatch. Open **Actions → Build NEON CRIME Android APK**, then download the `NEON-CRIME-Android-APK` artifact or the tagged prerelease.

## Controls
- Desktop: WASD / arrow keys to drive and steer; Space to brake.
- Touch: left/right steering pads and DRIVE/BRAKE buttons.

## Notes
This is the first playable vertical slice, not a finished AAA open-world game. Advanced SSR, volumetric clouds, full character systems, traffic AI, story missions and high-resolution authored texture packs are not yet implemented. Rendering quality automatically depends on device GPU/browser support.

All city geometry and game branding in this prototype are original.