varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

uniform float uTime;
uniform float uNoiseStrength;
uniform float uNoiseFrequency;

#pragma glslify: snoise = require('../utils/noise.glsl')

void main() {
  vUv = uv;
  vPosition = position;
  vNormal = normal;

  // Apply noise displacement
  vec3 pos = position;
  float noise = snoise(vec3(position.x * uNoiseFrequency, position.y * uNoiseFrequency, uTime * 0.5));
  pos += normal * noise * uNoiseStrength;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
