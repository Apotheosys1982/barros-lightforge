## What’s new in BARROS LightForge v0.3.0-rc.1

Inspect a new optional linear HDR focus and glare shader. The existing aperture interface remains available.

Evaluation checkpoint. Operator visual acceptance remains open. See CONTRACT.md and BLACKBOX.json for test limits.

## What’s new in BARROS LightForge v0.2.1-rc.1

Generate bounded GLSL light shafts from a configurable aperture and sampling budget.

shafts(profile) emits the Salt Hall ray integration block for a WebGL2 fragment shader. Positions are in metres. Provide plane X, aperture bottom/top, pitch, strength and sample count. The host supplies eye, p, d, L, warm, rgb, hash(vec2), edge(float,float). Require abs(L.x) above zero. The profile contains numbers only. This extraction covers shafts. Pool reflections and the Hall scene remain historical.
