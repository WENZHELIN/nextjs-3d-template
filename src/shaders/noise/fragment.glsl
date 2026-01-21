varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uNoiseFrequency;

#pragma glslify: snoise = require('../utils/noise.glsl')

void main() {
  // Create noise-based color mixing
  float noise = snoise(vec3(vPosition.x * uNoiseFrequency, vPosition.y * uNoiseFrequency, uTime * 0.3));
  noise = noise * 0.5 + 0.5; // Remap to 0-1

  // Mix colors based on noise
  vec3 color = mix(uColor1, uColor2, noise);

  // Add basic lighting
  vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
  float diff = max(dot(vNormal, lightDir), 0.0);
  color *= 0.5 + diff * 0.5;

  gl_FragColor = vec4(color, 1.0);
}
