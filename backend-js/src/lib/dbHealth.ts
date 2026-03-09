import { supabase } from './supabase';

export type DbHealthResult = {
  ok: boolean;
  details: string;
};

export async function checkDatabaseHealth(): Promise<DbHealthResult> {
  const { error, count } = await supabase.from('User').select('id', { count: 'exact', head: true });

  if (error) {
    return {
      ok: false,
      details: error.message,
    };
  }

  return {
    ok: true,
    details: `Supabase reachable. User rows visible: ${count ?? 0}`,
  };
}
