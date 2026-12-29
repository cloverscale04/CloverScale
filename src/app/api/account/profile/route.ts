import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { updateOwnProfile } from "@/lib/backend/accountClient";

const profileUpdateSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters."),
    phone: z
      .string()
      .trim()
      .max(24, "Phone number is too long.")
      .optional()
      .or(z.literal("")),
  })
  .strict();

export async function PATCH(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile input." },
      { status: 400 },
    );
  }

  const result = await updateOwnProfile(session.user.id, {
    name: parsed.data.name,
    phone: parsed.data.phone || undefined,
  });

  if (!result.configured) {
    return NextResponse.json(
      {
        error:
          "Partner database API is not connected yet. Profile changes cannot be saved until the backend contract is configured.",
      },
      { status: 503 },
    );
  }

  if (result.error || !result.data) {
    return NextResponse.json(
      { error: result.error ?? "Failed to update profile." },
      { status: 502 },
    );
  }

  return NextResponse.json({ user: result.data });
}
