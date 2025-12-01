// src/utils/apiHelpers.js
import { supabase } from '../api/supabase';

export async function getFlowers() {
  const { data, error } = await supabase.from('flowers').select('*');
  if (error) throw error;
  return data || [];
}
