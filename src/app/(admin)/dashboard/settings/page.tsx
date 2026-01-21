"use client";

import { useState, useEffect } from "react";
import { Button, Card, CardContent, Input, Textarea } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  socialLinks: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
}

const defaultSettings: SiteSettings = {
  siteName: "3D Portfolio",
  siteDescription: "A showcase of 3D web experiences",
  socialLinks: {},
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("key", "general")
        .single();

      if (data) {
        setSettings(data.value as SiteSettings);
      }
    } catch (err) {
      console.error("Error loading settings:", err);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const { error } = await supabase.from("site_settings").upsert({
        key: "general",
        value: settings,
        updated_at: new Date().toISOString(),
      });

      if (error) throw error;
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your portfolio site settings
        </p>
      </div>

      <form onSubmit={saveSettings}>
        {/* General Settings */}
        <Card className="mb-6">
          <CardContent className="space-y-6 p-6">
            <h2 className="text-lg font-semibold">General</h2>

            <Input
              label="Site Name"
              value={settings.siteName}
              onChange={(e) =>
                setSettings({ ...settings, siteName: e.target.value })
              }
              placeholder="My 3D Portfolio"
            />

            <Textarea
              label="Site Description"
              value={settings.siteDescription}
              onChange={(e) =>
                setSettings({ ...settings, siteDescription: e.target.value })
              }
              placeholder="A showcase of 3D web experiences"
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card className="mb-6">
          <CardContent className="space-y-6 p-6">
            <h2 className="text-lg font-semibold">Social Links</h2>

            <Input
              label="GitHub"
              value={settings.socialLinks.github || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, github: e.target.value },
                })
              }
              placeholder="https://github.com/username"
            />

            <Input
              label="Twitter"
              value={settings.socialLinks.twitter || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, twitter: e.target.value },
                })
              }
              placeholder="https://twitter.com/username"
            />

            <Input
              label="LinkedIn"
              value={settings.socialLinks.linkedin || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, linkedin: e.target.value },
                })
              }
              placeholder="https://linkedin.com/in/username"
            />
          </CardContent>
        </Card>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm text-green-600 dark:bg-green-900/20 dark:text-green-400">
            Settings saved successfully!
          </div>
        )}

        <div className="flex justify-end">
          <Button type="submit" isLoading={saving}>
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
