import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LiquidEmeraldBackdrop } from "@/components/animations/LiquidEmeraldBackdrop";
import { LoginView } from "@/components/auth/LoginView";
import { getRoleHomeRoute } from "@/lib/auth/rbac";

export const metadata: Metadata = {
  title: "Sign In — CloverScale",
  description: "Sign in to your CloverScale client or team workspace.",
  robots: { index: false, follow: false },
};

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await auth();
  if (session?.user?.id) {
    redirect(getRoleHomeRoute(session.user.role));
  }

  const { error } = await searchParams;
  const authConfigured = Boolean(
    process.env.AUTH_GOOGLE_ID &&
      process.env.AUTH_GOOGLE_SECRET &&
      process.env.AUTH_SECRET,
  );

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050706] pb-20 pt-28">
      <LiquidEmeraldBackdrop />
      <LoginView authConfigured={authConfigured} errorParam={error} />
    </section>
  );
}
