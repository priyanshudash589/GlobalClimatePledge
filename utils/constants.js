import { supabase } from './supabaseClient'

export async function COMMITMENTS() {
  const { data: themes, error: themeError } = await supabase
    .from('themes')
    .select('theme_id, theme_name, commitments(commitment_id, commitment_text)')
    .order('theme_id')

  if (themeError) {
    console.error('Error fetching themes:', themeError)
    return []
  }

  return themes
}
