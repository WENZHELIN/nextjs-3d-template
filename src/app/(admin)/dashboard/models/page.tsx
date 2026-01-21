"use client";

import { useState, useCallback } from "react";
import { Button, Card, CardContent, Input } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

export default function ModelsPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const supabase = createClient();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError(null);
    setSuccess(null);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      const result = await response.json();
      setSuccess(`Successfully uploaded: ${result.data.key}`);
      setUploadProgress(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const validFiles = files.filter((file) =>
      [".glb", ".gltf", ".fbx", ".obj"].some((ext) =>
        file.name.toLowerCase().endsWith(ext)
      )
    );

    if (validFiles.length === 0) {
      setError("Please upload valid 3D model files (GLB, GLTF, FBX, OBJ)");
      return;
    }

    for (const file of validFiles) {
      await uploadFile(file);
    }
  }, []);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      await uploadFile(file);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">3D Models</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Upload and manage your 3D model assets
        </p>
      </div>

      {/* Upload Area */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-lg font-semibold">Upload Model</h2>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
              isDragging
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                : "border-gray-300 dark:border-gray-700"
            }`}
          >
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
            <p className="mt-4 text-lg font-medium">
              Drag and drop 3D models here
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Supported formats: GLB, GLTF, FBX, OBJ
            </p>
            <p className="mt-1 text-sm text-gray-500">or</p>
            <label className="mt-4 inline-block">
              <input
                type="file"
                className="hidden"
                accept=".glb,.gltf,.fbx,.obj"
                multiple
                onChange={handleFileInput}
              />
              <span className="cursor-pointer rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90">
                Browse Files
              </span>
            </label>
          </div>

          {uploading && (
            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-4 rounded-lg bg-green-50 p-4 text-sm text-green-600 dark:bg-green-900/20 dark:text-green-400">
              {success}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Models List (placeholder) */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-lg font-semibold">Uploaded Models</h2>
          <p className="text-center text-gray-500 dark:text-gray-400">
            Models will appear here after uploading
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
