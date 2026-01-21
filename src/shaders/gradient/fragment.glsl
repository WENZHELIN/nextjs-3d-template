// Gradient Fragment Shader
// Requires: feature/shaders branch

uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uTime;
uniform float uMixFactor;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

void main() {
  // Create gradient based on UV coordinates
  float gradient = vUv.y;

  // Add time-based animation
  gradient += sin(uTime * 0.5) * 0.1;

  // Three-color gradient
  vec3 color;
  if (gradient < 0.5) {
    color = mix(uColorA, uColorB, gradient * 2.0);
  } else {
    color = mix(uColorB, uColorC, (gradient - 0.5) * 2.0);
  }

  // Apply mix factor
  color = mix(vec3(0.5), color, uMixFactor);

  // Fresnel effect based on view angle
  vec3 viewDirection = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - dot(viewDirection, vNormal), 3.0);
  color += fresnel * 0.2;

  gl_FragColor = vec4(color, 1.0);
}
