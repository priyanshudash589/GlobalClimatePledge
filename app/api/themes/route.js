import { supabase } from '@/lib/supabaseClient'
import { NextResponse } from 'next/server'

export async function GET() {
  const { data, error } = await supabase
    .from('themes')
    .select('theme_id, theme_name, commitments(commitment_id, commitment_text)')
    .order('theme_id')

  if (error) return NextResponse.json({ error }, { status: 400 })

  return NextResponse.json(data)
}
