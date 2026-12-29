"use client";

import { useState } from "react";
import type { AccountUser, UserRole } from "@/lib/backend/accountClient";

interface AdminRoleManagerProps {
  users: AccountUser[];
  backendConfigured: boolean;
}

/**
 * Super Admin user & role management table.
 * All role changes are authorized server-side at /api/admin/users/role.
 */
export function AdminRoleManager({
  users,
  backendConfigured,
}: AdminRoleManagerProps) {
  const [userList, setUserList] = useState(users);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    setUpdatingId(userId);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/users/role", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role }),
      });
      const data = (await res.json()) as { error?: string; user?: AccountUser };
      if (!res.ok) {
        setStatusMsg(data.error ?? "Failed to update role.");
      } else if (data.user) {
        setUserList((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role } : u)),
        );
        setStatusMsg("Role updated.");
      }
    } catch {
      setStatusMsg("Network error while updating role.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (!backendConfigured || userList.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 text-xs leading-relaxed text-[#9fb3a7] backdrop-blur-xl">
        <p className="text-sm font-medium text-white">
          User &amp; Role Management
        </p>
        <p className="mt-2">
          {backendConfigured
            ? "No user records returned from the partner backend yet."
            : "Partner database API is not connected yet. Connect BACKEND_API_URL and BACKEND_SERVICE_TOKEN to manage users and assign roles."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#07140E]/75 p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-medium text-white">
          User &amp; Role Management
        </h2>
        {statusMsg && <p className="text-xs text-emerald-300">{statusMsg}</p>}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.12em] text-[#789184]">
            <tr>
              <th className="py-2.5 pr-4">Name</th>
              <th className="py-2.5 pr-4">Email</th>
              <th className="py-2.5">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8">
            {userList.map((u) => (
              <tr key={u.id}>
                <td className="py-3 pr-4 text-white">{u.name}</td>
                <td className="py-3 pr-4 text-[#9fb3a7]">{u.email}</td>
                <td className="py-3">
                  <select
                    aria-label={`Role for ${u.email}`}
                    value={u.role}
                    disabled={updatingId === u.id}
                    onChange={(e) =>
                      handleRoleChange(u.id, e.target.value as UserRole)
                    }
                    className="rounded-lg border border-white/12 bg-[#050706] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                  >
                    <option value="client">Client</option>
                    <option value="team_member">Team Member</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
