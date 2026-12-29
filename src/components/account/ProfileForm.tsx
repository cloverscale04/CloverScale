"use client";

import { useState } from "react";
import Image from "next/image";
import { Info, Save, User } from "lucide-react";
import type { UserRole } from "@/lib/backend/accountClient";

const ROLE_LABELS: Record<UserRole, string> = {
  client: "Client",
  team_member: "Team Member",
  super_admin: "Super Admin",
};

interface ProfileFormProps {
  initialName: string;
  email: string;
  image?: string | null;
  phone?: string | null;
  createdAt?: string | null;
  role: UserRole;
  backendConfigured: boolean;
}

/**
 * User profile editor. Role and authentication provider are strictly read-only.
 */
export function ProfileForm({
  initialName,
  email,
  image,
  phone,
  createdAt,
  role,
  backendConfigured,
}: ProfileFormProps) {
  const [name, setName] = useState(initialName);
  const [phoneValue, setPhoneValue] = useState(phone ?? "");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone: phoneValue }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: data.error ?? "Unable to update profile.",
        });
      } else {
        setStatusMsg({ type: "success", text: "Profile updated." });
      }
    } catch {
      setStatusMsg({
        type: "error",
        text: "Network error while updating profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl sm:p-8"
    >
      {/* Profile Photo & Identity */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-400/35 bg-[#0B2A1C]">
          {image ? (
            <Image
              src={image}
              alt={initialName || "Profile"}
              width={64}
              height={64}
              className="h-full w-full object-cover"
            />
          ) : (
            <User className="h-7 w-7 text-emerald-300" aria-hidden="true" />
          )}
        </div>
        <div>
          <h2 className="text-base font-medium text-white">
            {initialName || "CloverScale Account"}
          </h2>
          <p className="text-xs text-[#9fb3a7]">{email}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300">
              Role: {ROLE_LABELS[role]}
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[#c7d4cc]">
              Provider: Google
            </span>
            {createdAt && (
              <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[#9fb3a7]">
                Joined: {createdAt}
              </span>
            )}
          </div>
        </div>
      </div>

      {!backendConfigured && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3.5 text-xs text-[#b2c4b9]"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
            aria-hidden="true"
          />
          <span>
            Partner database integration is not connected yet. Profile edits
            will persist once <code>BACKEND_API_URL</code> is configured.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="profile-name"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-xl border border-white/12 bg-[#050706]/70 px-3.5 py-2.5 text-[13px] text-white focus:border-emerald-400/55 focus:outline-none focus:ring-2 focus:ring-emerald-400/15"
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Email Address (Read-Only)
          </label>
          <input
            id="profile-email"
            type="email"
            value={email}
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-white/8 bg-[#050706]/40 px-3.5 py-2.5 text-[13px] text-white/60"
          />
        </div>

        <div>
          <label
            htmlFor="profile-phone"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={phoneValue}
            onChange={(e) => setPhoneValue(e.target.value)}
            placeholder="Not provided"
            className="w-full rounded-xl border border-white/12 bg-[#050706]/70 px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/35 focus:border-emerald-400/55 focus:outline-none focus:ring-2 focus:ring-emerald-400/15"
          />
        </div>

        <div>
          <label
            htmlFor="profile-role"
            className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#c7d4cc]"
          >
            Assigned Role (Read-Only)
          </label>
          <input
            id="profile-role"
            type="text"
            value={ROLE_LABELS[role]}
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-white/8 bg-[#050706]/40 px-3.5 py-2.5 text-[13px] text-white/60"
          />
        </div>
      </div>

      {statusMsg && (
        <p
          role="status"
          className={
            statusMsg.type === "error"
              ? "text-xs text-rose-300"
              : "text-xs text-emerald-300"
          }
        >
          {statusMsg.text}
        </p>
      )}

      <div className="flex justify-end border-t border-white/10 pt-5">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600 px-5 py-2.5 text-[13px] text-white transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>
    </form>
  );
}
