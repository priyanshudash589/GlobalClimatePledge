import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function GET() {
  const { data, error } = await supabase
    .from('user_commitments')
    .select(`
      id,
      pledged_at,
      users (
        name,
        state,
        profile_type
      ),
      commitments (
        commitment_text,
        themes (
          theme_name
        )
      )
    `);

  if (error) {
    console.error("Error fetching pledges:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Group by user (since each user may have multiple commitments)
  const grouped = Object.values(
    data.reduce((acc: any, row: any) => {
      const userName = row.users.name;
      if (!acc[userName]) {
        acc[userName] = {
          pledge_id: row.id,
          name: row.users.name,
          state: row.users.state,
          profile_type: row.users.profile_type,
          pledged_at: row.pledged_at,
          commitments: [],
        };
      }
      acc[userName].commitments.push({
        text: row.commitments.commitment_text,
        theme: row.commitments.themes.theme_name,
      });
      return acc;
    }, {})
  );

  return NextResponse.json(grouped);
}
