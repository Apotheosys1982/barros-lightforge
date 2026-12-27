# BARROS LightForge

<p align="center">
<a href="CONTRACT.md"><img src="docs/badges/api.svg" alt="Read Contract"></a>
<a href="BLACKBOX.json"><img src="docs/badges/proof.svg" alt="Inspect Evidence"></a>
<a href="CHANGELOG.md"><img src="docs/badges/history.svg" alt="See Changes"></a>
</p>

Generate bounded GLSL light shafts from a configurable aperture and sampling budget.

shafts(profile) emits the Salt Hall ray integration block for a WebGL2 fragment shader. Positions are in metres. Provide plane X, aperture bottom/top, pitch, strength and sample count. The host supplies eye, p, d, L, warm, rgb, hash(vec2), edge(float,float). Require abs(L.x) above zero. The profile contains numbers only. This extraction covers shafts. Pool reflections and the Hall scene remain historical.

### Reproduce

Use Node 22. Run `npm ci --ignore-scripts --no-audit` then `npm test` from the release checkout. Check the package digest against SHA256SUMS before local installation. See [implementation origins](LINEAGE.json) and [terms](NOTICE.md).

### Optical response · 0.3.0-rc.1

An opt-in HDR pass supports focus, peripheral softness, colour adjustment and local glare. Use with a compatible host depth and metering path. See the contract for bounds and the receipt for the scope of the browser trial.
