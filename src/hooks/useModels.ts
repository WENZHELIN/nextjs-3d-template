"use client";

import { useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Model, InsertModel, UpdateModel } from "@/types";

interface UseModelsReturn {
  models: Model[];
  loading: boolean;
  error: string | null;
  fetchModels: (workId?: string) => Promise<void>;
  createModel: (data: InsertModel) => Promise<Model | null>;
  updateModel: (id: string, data: Partial<UpdateModel>) => Promise<Model | null>;
  deleteModel: (id: string) => Promise<boolean>;
}

export function useModels(initialWorkId?: string): UseModelsReturn {
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const fetchModels = useCallback(
    async (workId?: string) => {
      setLoading(true);
      setError(null);

      try {
        let query = supabase.from("models").select("*");

        if (workId || initialWorkId) {
          query = query.eq("work_id", workId || initialWorkId);
        }

        const { data, error: fetchError } = await query.order("created_at", {
          ascending: false,
        });

        if (fetchError) throw fetchError;

        setModels(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch models");
      } finally {
        setLoading(false);
      }
    },
    [supabase, initialWorkId]
  );

  const createModel = useCallback(
    async (data: InsertModel): Promise<Model | null> => {
      setLoading(true);
      setError(null);

      try {
        const { data: model, error: createError } = await supabase
          .from("models")
          .insert(data)
          .select()
          .single();

        if (createError) throw createError;

        setModels((prev) => [model, ...prev]);
        return model;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to create model");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [supabase]
  );

  const updateModel = useCallback(
    async (id: string, data: Partial<UpdateModel>): Promise<Model | null> => {
      setLoading(true);
      setError(null);

      try {
        const { data: model, error: updateError } = await supabase
          .from("models")
          .update(data)
          .eq("id", id)
          .select()
          .single();

        if (updateError) throw updateError;

        setModels((prev) =>
          prev.map((m) => (m.id === id ? model : m))
        );
        return model;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update model");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [supabase]
  );

  const deleteModel = useCallback(
    async (id: string): Promise<boolean> => {
      setLoading(true);
      setError(null);

      try {
        const { error: deleteError } = await supabase
          .from("models")
          .delete()
          .eq("id", id);

        if (deleteError) throw deleteError;

        setModels((prev) => prev.filter((m) => m.id !== id));
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to delete model");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [supabase]
  );

  return {
    models,
    loading,
    error,
    fetchModels,
    createModel,
    updateModel,
    deleteModel,
  };
}
