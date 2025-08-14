// app/leaderboard/page.js
'use client';
import React from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function LeaderboardPage() {
  const [range, setRange] = React.useState('week');
  const { data, isLoading, error } = useSWR(`/api/leaderboard?range=${range}`, fetcher, { refreshInterval: 15000 });

  return (
    <main style={{maxWidth:720, margin:'0 auto', padding:'24px'}}>
      <h1>Family Leaderboard</h1>
      <div style={{display:'flex', gap:8, margin:'12px 0'}}>
        {['week','month','all'].map(r => (
          <button key={r} onClick={()=>setRange(r)} disabled={range===r}>{r.toUpperCase()}</button>
        ))}
      </div>

      {isLoading && <p>Loading…</p>}
      {error && <p>Oops: {String(error)}</p>}

      <ol>
        {data?.rows?.map((row, i) => (
          <li key={row.display_name}
              style={{display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #eee'}}>
            <span>#{i+1} {row.display_name}</span>
            <strong>{row.xp} XP</strong>
          </li>
        ))}
      </ol>
    </main>
  );
}

