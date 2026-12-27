# LightForge 0.3.0-rc.1

shafts(profile) emits the Salt Hall ray integration block for a WebGL2 fragment shader. Positions are in metres. Provide plane X, aperture bottom/top, pitch, strength and sample count. The host supplies eye, p, d, L, warm, rgb, hash(vec2), edge(float,float). Require abs(L.x) above zero. The profile contains numbers only. This extraction covers shafts. Pool reflections and the Hall scene remain historical.

See [executable examples](test.mjs). Host code retains all state and storage authority.

optics({scatter,fringe}) supplies a GLSL perceive(uv) function for one linear HDR target, before tone mapping. The host supplies hdr, positive reciprocal near/far distances in clipInv, a resolved WebGL perspective depthMap, pixel size texel, pupil estimate in mm, focus in reciprocal metres and signed balance. Eight depth-gated samples soften peripheral and defocused areas. Eight offset highlights approximate local scatter. Use scatter in [0,0.25], fringe in [0,2]. No ray-based lens transport or physiological calibration is implied. Only the perception path uses this extension.
