# LightForge 0.2.1-rc.1

shafts(profile) emits the Salt Hall ray integration block for a WebGL2 fragment shader. Positions are in metres. Provide plane X, aperture bottom/top, pitch, strength and sample count. The host supplies eye, p, d, L, warm, rgb, hash(vec2), edge(float,float). Require abs(L.x) above zero. The profile contains numbers only. This extraction covers shafts. Pool reflections and the Hall scene remain historical.

See [executable examples](test.mjs). Host code retains all state and storage authority.
