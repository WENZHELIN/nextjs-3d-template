// Noise Fragment Shader
// Requires: feature/shaders branch

uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uTime;

varying vec2 vUv;
varying float vElevation;

void main() {
  // Mix colors based on elevation
  float mixStrength = (vElevation + 0.5) * 0.5;
  vec3 color = mix(uColorA, uColorB, mixStrength);

  // Add subtle animation
  color += 0.05 * sin(vUv.x * 10.0 + uTime);

  gl_FragColor = vec4(color, 1.0);
}
