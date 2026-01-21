varying vec2 vUv;
varying vec3 vPosition;

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uAngle;
uniform float uSpeed;

#define PI 3.14159265359

void main() {
  // Animated gradient direction
  float angle = uAngle + uTime * uSpeed;
  vec2 dir = vec2(cos(angle), sin(angle));

  // Calculate gradient position
  float gradientPos = dot(vUv - 0.5, dir) + 0.5;
  gradientPos = clamp(gradientPos, 0.0, 1.0);

  // Three-color gradient
  vec3 color;
  if (gradientPos < 0.5) {
    color = mix(uColor1, uColor2, gradientPos * 2.0);
  } else {
    color = mix(uColor2, uColor3, (gradientPos - 0.5) * 2.0);
  }

  gl_FragColor = vec4(color, 1.0);
}
