# Custom portrait mode

This fork replaces the main anatomical head view with two supplied portrait images:

- `public/face/closed.png` — default closed-mouth portrait
- `public/face/talking.png` — speaking portrait

`src/ui/components/PhotoFace.tsx` watches CHIMERA's latest output telemetry. It switches to the speaking portrait when the synthesizer gate and output RMS indicate active output, then returns to the closed-mouth portrait after a short release delay. The rest of the CHIMERA audio engine and mode panels are unchanged. The Bestiary mode continues to show its creature view.

The project build was not run in this environment because Bun and the project dependencies are not installed.
