"use client";

export const dynamic = "force-dynamic";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/nextjs";
import { useState, useEffect } from "react";

export default function ManageApplicationPage() {
  const { orgId, userId } = useAuth();
  const current = useQuery(
    api["manage-application"].queries.get,
    orgId && userId ? { orgId, userId } : "skip"
  );
  const save = useMutation(api["manage-application"].mutations.save);

  const [theme, setTheme] = useState("system");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (current) {
      setTheme(current.theme ?? "system");
      setEmailNotifications(current.emailNotifications ?? true);
      setLanguage(current.language ?? "en");
    }
  }, [current]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!orgId || !userId) return;
    setSaving(true);
    try {
      await save({ orgId, userId, theme, emailNotifications, language });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  if (!orgId) {
    return <div className="p-6 text-muted-foreground">Select an organization to continue.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Application</h1>

      {saved && (
        <div className="bg-green-50 text-green-700 p-3 rounded mb-4">Settings saved.</div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label htmlFor="theme" className="block text-sm font-medium mb-1">Theme</label>
          <input
            id="theme"
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="language" className="block text-sm font-medium mb-1">Language</label>
          <input
            id="language"
            type="text"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            id="emailNotifications"
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
            className="rounded"
          />
          <label htmlFor="emailNotifications" className="text-sm font-medium">Email Notifications</label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-primary text-primary-foreground px-4 py-2 rounded disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
