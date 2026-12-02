import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const interests = new Set(["general", "planting", "cleanup", "education"]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Илгээсэн мэдээллийг уншиж чадсангүй." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Мэдээллийн формат буруу байна." }, { status: 400 });
  }

  const { name, email, interest } = body as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 100 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof interest !== "string" ||
    !interests.has(interest)
  ) {
    return NextResponse.json({ error: "Нэр, и-мэйл эсвэл сонирхлын мэдээллээ шалгана уу." }, { status: 400 });
  }

  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Бүртгэл хадгалах Supabase тохиргоо хийгдээгүй байна." },
      { status: 503 },
    );
  }

  const { error } = await supabase.from("members").insert({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    interest,
  });

  if (error) {
    console.error("EcoClub member registration failed:", error.message);
    return NextResponse.json(
      { error: "Бүртгэлийг хадгалж чадсангүй. И-мэйл хаяг давхардсан эсэхийг шалгана уу." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
