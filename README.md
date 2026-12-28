# Pocket Street Racer

A small landscape-friendly mobile racing game prototype. It includes a start menu, one player car, traffic, distance scoring, pause/restart, and touch controls for steering, gas, and brake.

## Build an Android APK with GitHub Actions

1. Open **Actions** and run **Build Android APK** (or push a commit to `main`).
2. When the workflow succeeds, open its run and download the `Pocket-Street-Racer-APK` artifact.

The workflow creates a debug APK for testing. A release-signed APK requires a signing key and secrets configured in GitHub.

## Run locally in a browser

Open `index.html` in a modern browser. For Android packaging, the workflow uses Capacitor.
