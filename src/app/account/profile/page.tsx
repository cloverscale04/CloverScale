import type { Metadata } from "next";
import { ProfileForm } from "@/components/account/ProfileForm";
import { WorkspaceShell } from "@/components/account/WorkspaceShell";
import { requireAuth } from "@/lib/auth/rbac";
import { fetchUserProfile } from "@/lib/backend/accountClient";

export const metadata: Metadata = {
  title: "Profile — CloverScale",
  robots: { index: false, follow: false },
};

export default async function AccountProfilePage() {
  const session = await requireAuth();
  const profileResult = await fetchUserProfile(
    session.user.id,
    session.user.email ?? "",
  );
  const profile = profileResult.data;

  return (
    <WorkspaceShell
      user={session.user}
      title="Your Profile"
      subtitle="Manage your personal details and view your assigned workspace role."
    >
      <ProfileForm
        initialName={profile?.name ?? session.user.name ?? ""}
        email={profile?.email ?? session.user.email ?? ""}
        image={profile?.image ?? session.user.image}
        phone={profile?.phone}
        createdAt={profile?.createdAt}
        role={session.user.role}
        backendConfigured={profileResult.configured}
      />
    </WorkspaceShell>
  );
}
