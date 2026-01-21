// Application constants

export const APP_NAME = "3D Portfolio";
export const APP_DESCRIPTION = "A showcase of 3D web experiences";

// File upload limits
export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

// Allowed file extensions
export const ALLOWED_MODEL_EXTENSIONS = [".glb", ".gltf", ".fbx", ".obj"];
export const ALLOWED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
export const ALLOWED_VIDEO_EXTENSIONS = [".mp4", ".webm"];

// MIME types
export const MODEL_MIME_TYPES = [
  "model/gltf-binary",
  "model/gltf+json",
  "application/octet-stream",
];
export const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const VIDEO_MIME_TYPES = ["video/mp4", "video/webm"];

// Pagination
export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 100;

// 3D Scene defaults
export const DEFAULT_TRANSFORM = {
  position: [0, 0, 0] as [number, number, number],
  rotation: [0, 0, 0] as [number, number, number],
  scale: [1, 1, 1] as [number, number, number],
};

// Camera defaults
export const DEFAULT_CAMERA_POSITION = [0, 2, 5] as [number, number, number];
export const DEFAULT_CAMERA_FOV = 75;
export const DEFAULT_CAMERA_NEAR = 0.1;
export const DEFAULT_CAMERA_FAR = 1000;

// Light defaults
export const DEFAULT_AMBIENT_INTENSITY = 0.5;
export const DEFAULT_DIRECTIONAL_INTENSITY = 1;
export const DEFAULT_DIRECTIONAL_POSITION = [5, 5, 5] as [number, number, number];

// Routes
export const ROUTES = {
  HOME: "/",
  WORKS: "/works",
  LOGIN: "/auth/login",
  DASHBOARD: "/dashboard",
  DASHBOARD_WORKS: "/dashboard/works",
  DASHBOARD_MODELS: "/dashboard/models",
  DASHBOARD_SETTINGS: "/dashboard/settings",
} as const;

// Feature branches
export const FEATURE_BRANCHES = [
  {
    name: "r3f-basic",
    title: "React Three Fiber",
    description: "Declarative 3D graphics with React",
    dependencies: ["@react-three/fiber", "@react-three/drei", "three"],
  },
  {
    name: "shaders",
    title: "Custom Shaders",
    description: "GLSL shader integration",
    dependencies: ["glslify", "glslify-loader", "raw-loader"],
    basedOn: "r3f-basic",
  },
  {
    name: "particles",
    title: "Particle Systems",
    description: "GPU-accelerated particles",
    basedOn: "r3f-basic",
  },
  {
    name: "physics",
    title: "Physics",
    description: "Rapier physics engine",
    dependencies: ["@react-three/rapier"],
    basedOn: "r3f-basic",
  },
  {
    name: "scroll",
    title: "Scroll Animations",
    description: "GSAP + ScrollTrigger",
    dependencies: ["gsap", "@gsap/react"],
    basedOn: "r3f-basic",
  },
  {
    name: "audio",
    title: "Audio",
    description: "Web Audio API integration",
    dependencies: ["tone"],
    basedOn: "r3f-basic",
  },
  {
    name: "post-processing",
    title: "Post Processing",
    description: "Visual effects & filters",
    dependencies: ["@react-three/postprocessing", "postprocessing"],
    basedOn: "r3f-basic",
  },
  {
    name: "webxr",
    title: "WebXR",
    description: "AR/VR experiences",
    dependencies: ["@react-three/xr"],
    basedOn: "r3f-basic",
  },
  {
    name: "ai",
    title: "AI",
    description: "AI-powered features",
    dependencies: ["ai", "@ai-sdk/openai"],
    basedOn: "main",
  },
] as const;
