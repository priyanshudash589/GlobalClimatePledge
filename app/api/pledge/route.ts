import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, mobile, state, profileType, commitments } = body;

  const { data: userData, error: userError } = await supabase
    .from("users")
    .insert([{ name, email, mobile, state, profile_type: profileType }])
    .select()
    .single();

  if (userError) return NextResponse.json(userError, { status: 400 });

  const userId = userData.user_id;
  const rows = commitments.map((id: number) => ({
    user_id: userId,
    commitment_id: id,
  }));
  await supabase.from("user_commitments").insert(rows);

  const { error: commitError } = await supabase
    .from("user_commitments")
    .insert(rows);
  if (commitError) return NextResponse.json(commitError, { status: 400 });

  return NextResponse.json({ success: true });
}
