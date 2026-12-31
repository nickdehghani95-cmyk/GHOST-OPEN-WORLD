# EVERYDAY WORLD

A mobile-first 3D life-simulation prototype built with Three.js, WebGL 2 and Capacitor. This repository has been repurposed from the previous driving prototype into **Everyday World**.

## Playable systems in this build
- Landscape mobile controls and desktop keyboard controls.
- Switchable third-person follow and free top-down camera.
- A controllable human character with basic outfit/hair customization.
- A compact residential neighborhood with a starter home, shop, park and social area.
- Enterable starter-home interior with interactive bed, shower and kitchen.
- Four needs: hunger, energy, hygiene and social.
- Three autonomous residents with simple daily movement and conversations.
- A starter job loop and in-game currency.
- Basic build mode: place and rotate furniture.
- Day/night lighting cycle and weather-state changes.
- Local save/load using browser storage.

## Run locally
```bash
npm install
npm run dev
```
Open the Vite URL in a WebGL 2-capable browser. Build with `npm run build`.

## Android APK
The GitHub Actions workflow builds a debug APK on pushes to `main` and manual dispatch. Open **Actions → Build Everyday World Android APK** and download the `EVERYDAY-WORLD-Android-APK` artifact.

## Controls
- Desktop: WASD / arrow keys to move, E to interact, C to switch camera, B to toggle build mode, R to rotate furniture.
- Touch: left movement pad, right look pad, and on-screen interact/camera/build buttons.
- Tap an activity prompt or nearby object to use it.

## Scope and limitations
This is an initial playable vertical slice, not a finished large-scale commercial life simulator. Character models are stylized procedural placeholders; advanced face rigs, full voice/dialogue, complex family trees, large-city streaming, authored animation packs and extensive careers remain future work. Graphics scale with device capability. Android 17 compatibility must be confirmed on a real Android 17 device after installation; CI builds the Android package but cannot certify every handset.

All project code and generated scene geometry are original.
