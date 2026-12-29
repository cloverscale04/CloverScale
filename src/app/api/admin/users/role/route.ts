import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { updateUserRoleAdmin } from "@/lib/backend/accountClient";

const roleUpdateSchema = z
  .object({
    userId: z.string().trim().min(1, "User ID is required."),
    role: z.enum(["client", "team_member", "super_admin"]),
  })
  .strict();

export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user.role !== "super_admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = roleUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid role payload." },
      { status: 400 },
    );
  }

  const result = await updateUserRoleAdmin(
    session.user.id,
    parsed.data.userId,
    parsed.data.role,
  );

  if (!result.configured) {
    return NextResponse.json(
      {
        error:
          "Partner database API is not connected yet. Role updates require the backend integration.",
      },
      { status: 503 },
    );
  }

  if (result.error || !result.data) {
    return NextResponse.json(
      { error: result.error ?? "Failed to update role." },
      { status: 502 },
    );
  }

  return NextResponse.json({ user: result.data });
}
