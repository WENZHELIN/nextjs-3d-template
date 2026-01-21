// Re-export database types
export * from "./database";

// Additional application types

export interface Transform3D {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export interface WorkMetadata {
  tags?: string[];
  technologies?: string[];
  demoUrl?: string;
  githubUrl?: string;
  [key: string]: unknown;
}

export interface UploadResult {
  url: string;
  key: string;
  size: number;
  type: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// User types (from Supabase Auth)
export interface User {
  id: string;
  email?: string;
  user_metadata: {
    avatar_url?: string;
    full_name?: string;
    [key: string]: unknown;
  };
}

export interface Session {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_at?: number;
}
