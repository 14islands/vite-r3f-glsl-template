// Fragment shader using glslify and glsl-noise
#pragma glslify: snoise2 = require('glsl-noise/simplex/2d')

precision mediump float;
uniform float uTime;
varying vec2 vUv;

void main() {
  float n = snoise2(vUv * 3.0 + vec2(uTime * 0.1));
  vec3 color = 0.5 + 0.5 * cos(vec3(0.0, 2.0, 4.0) + n * 6.28318);
  gl_FragColor = vec4(color, 1.0);
}


