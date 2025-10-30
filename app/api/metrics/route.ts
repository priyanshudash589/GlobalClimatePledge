import { NextResponse } from 'next/server';
import { supabase } from "@/lib/supabaseClient";

export async function GET() {
  const { data, error } = await supabase.from('users').select('profile_type');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const metrics = {
    students: data.filter(u => u.profile_type === 'Student').length,
    professionals: data.filter(u => u.profile_type === 'Working Professional').length,
    others: data.filter(u => u.profile_type === 'Other').length,
  };

  return NextResponse.json(metrics);
}
