// app/api/leaderboard/route.js
import { supabaseAdmin } from '../../../lib/supabaseAdmin';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const range = (searchParams.get('range') || 'week').toLowerCase(); // week|month|all
  const view = {
    week: 'leaderboard_this_week',
    month: 'leaderboard_this_month',
    all: 'leaderboard_all_time'
  }[range] || 'leaderboard_this_week';

  const { data, error } = await supabaseAdmin
    .from(view)
    .select('display_name,xp')
    .eq('family_id', process.env.FAMILY_ID)
    .order('xp', { ascending: false });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'content-type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ rows: data || [] }), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  });
}

