# Hush: Spatial ASMR Studio (Electron project)

The whole app is `index.html` (a single self-contained page) wrapped by `main.js`.

Hush is a spatial ASMR studio for Windows that works as both a sound generator and a 3D mixer. It starts with three sounds (white noise, ocean waves and a low hum), and each can be switched to any generator type: a pure tone with a carrier frequency from 20 Hz to 12 kHz, a binaural beat, an isochronic pulse, humming harmonics, breath, soft noise, and so on. You can add as many generators as you like, or bring in your own audio by clicking a button or dragging files onto the window. Every sound, whether generated or uploaded, has its own volume, brightness, mute and solo controls. Master volume, room reverb and a sleep timer that fades everything out are in the header, and five color themes (Soft glow, Warm ember, Neon, Cyberpunk and Aurora) change the look of the whole app.

Placement and movement are the heart of it. The top view and side view show where each sound sits around your head, and you can drag a sound anywhere: left, right, front, back, up, down, nearer or farther. Five snap positions (H1 through H5) jump a sound to left, front, top, right or back. Sounds can also move on their own: orbiting clockwise or counterclockwise, sweeping left and right, drifting up and down, passing front to back, or tracing a figure eight, with adjustable speed and width. Binaural beats are the one exception, since they need a different tone in each ear and so skip the 3D positioning. The recorder panel shows live left and right level meters and a mirrored spectrum all the time. Press Record to capture the mix exactly as you hear it, then save it as an MP3 or a WAV.

## Run it
    npm install
    npm start

## Build the Windows installer and portable exe (run on Windows)
    npm install
    npm run dist

Output goes to `release/`: an installer (`Hush Setup 1.0.0.exe`) and a portable `Hush 1.0.0.exe`.
Requires Node.js 18 or newer (https://nodejs.org).

## Change things
- App name, version, icon: `package.json` and `build/icon.ico` / `build/icon.png`.
- The interface and audio engine: `index.html`.
- Window size and behavior: `main.js`.
- Third-party notices: `THIRD-PARTY-NOTICES.txt` (the MP3 encoder, lamejs, is LGPL-3.0).

Not code-signed. For public distribution, add a signing certificate to the `build.win` section
(see the electron-builder docs) so Windows SmartScreen does not warn users.
