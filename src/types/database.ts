export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      works: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          slug: string;
          description: string | null;
          thumbnail_url: string | null;
          is_published: boolean;
          is_featured: boolean;
          metadata: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          slug: string;
          description?: string | null;
          thumbnail_url?: string | null;
          is_published?: boolean;
          is_featured?: boolean;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          slug?: string;
          description?: string | null;
          thumbnail_url?: string | null;
          is_published?: boolean;
          is_featured?: boolean;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "works_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      models: {
        Row: {
          id: string;
          work_id: string;
          name: string;
          r2_key: string;
          file_type: string | null;
          file_size: number | null;
          thumbnail_url: string | null;
          transform: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          work_id: string;
          name: string;
          r2_key: string;
          file_type?: string | null;
          file_size?: number | null;
          thumbnail_url?: string | null;
          transform?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          work_id?: string;
          name?: string;
          r2_key?: string;
          file_type?: string | null;
          file_size?: number | null;
          thumbnail_url?: string | null;
          transform?: Json;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "models_work_id_fkey";
            columns: ["work_id"];
            isOneToOne: false;
            referencedRelation: "works";
            referencedColumns: ["id"];
          }
        ];
      };
      site_settings: {
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      analytics: {
        Row: {
          id: string;
          work_id: string | null;
          event_type: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          work_id?: string | null;
          event_type?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          work_id?: string | null;
          event_type?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "analytics_work_id_fkey";
            columns: ["work_id"];
            isOneToOne: false;
            referencedRelation: "works";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Helper types
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];

export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

// Convenience types
export type Work = Tables<"works">;
export type Model = Tables<"models">;
export type SiteSetting = Tables<"site_settings">;
export type AnalyticsEvent = Tables<"analytics">;

export type InsertWork = InsertTables<"works">;
export type InsertModel = InsertTables<"models">;
export type UpdateWork = UpdateTables<"works">;
export type UpdateModel = UpdateTables<"models">;
