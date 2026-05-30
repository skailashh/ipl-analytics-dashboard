import { useState, useMemo } from 'react';
import { C, TEAM_META } from '../data/constants.js';
import { Card, SectionTitle, BackBtn, WinPctBar } from '../components/UI.jsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Cell } from 'recharts';
import stats from '../data/stats.json';

function PlayerCard({ name, onClose }) {
  const franchises = stats.playerFranchiseData[name];
  if (!franchises) return null;

  const entries = Object.entries(franchises).sort((a, b) => (b[1].runs + b[1].wickets * 20) - (a[1].runs + a[1].wickets * 20));
  const totals = entries.reduce((acc, [, d]) => ({
    runs: acc.runs + d.runs, wickets: acc.wickets + d.wickets,
    sixes: acc.sixes + d.sixes, fours: acc.fours + d.fours,
    matches: acc.matches + d.matches,
  }), { runs: 0, wickets: 0, sixes: 0, fours: 0, matches: 0 });

  const isBatter = totals.runs > totals.wickets * 25;
  const barDataRuns = entries.map(([team, d]) => ({ team: TEAM_META[team]?.short || team, runs: d.runs, color: TEAM_META[team]?.color || C.muted }));
  const barDataWkts = entries.map(([team, d]) => ({ team: TEAM_META[team]?.short || team, wickets: d.wickets, color: TEAM_META[team]?.color || C.muted }));
  const multiTeam = entries.length > 1;

  return (
    <div style={{ marginTop: 28 }}>
      {/* Player header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: `linear-gradient(135deg, ${C.gold}44, ${C.orange}44)`,
            border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 24,
          }}>🏏</div>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 900, fontFamily: 'Georgia, serif', color: C.text, marginBottom: 4 }}>{name}</h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {entries.map(([team]) => {
                const m = TEAM_META[team];
                return m ? (
                  <span key={team} style={{ fontSize: 11, fontWeight: 700, color: m.color, background: `${m.color}22`, padding: '2px 8px', borderRadius: 10 }}>
                    {m.short}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        </div>
        <button onClick={onClose} style={{ padding: '6px 14px', borderRadius: 8, background: C.card2, border: `1px solid ${C.border}`, color: C.muted, cursor: 'pointer', fontSize: 13 }}>✕ Clear</button>
      </div>

      {/* Career totals */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 22 }}>
        {[
          { label: 'Career Runs', value: totals.runs.toLocaleString(), accent: C.gold },
          { label: 'Career Wickets', value: totals.wickets, accent: C.teal },
          { label: 'Sixes', value: totals.sixes, accent: C.orange },
          { label: 'Fours', value: totals.fours, accent: C.purple },
          { label: 'Matches', value: totals.matches, accent: C.muted },
        ].map((s, i) => (
          <div key={i} style={{ background: C.card2, border: `1px solid ${s.accent}44`, borderTop: `3px solid ${s.accent}`, borderRadius: 12, padding: '14px 16px' }}>
            <div style={{ color: C.muted, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{s.label}</div>
            <div style={{ color: C.text, fontSize: 22, fontWeight: 900, fontFamily: 'Georgia, serif' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: multiTeam ? '1fr 1fr' : '1fr', gap: 20 }}>
        {/* Per-franchise breakdown table */}
        <Card>
          <SectionTitle>Stats by Franchise</SectionTitle>
          {entries.map(([team, d], i) => {
            const tm = TEAM_META[team];
            const color = tm?.color || C.muted;
            return (
              <div key={i} style={{ padding: '14px 0', borderBottom: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
                  <span style={{ color: color, fontWeight: 800, fontSize: 14 }}>{tm?.short || team}</span>
                  <span style={{ color: C.muted, fontSize: 12 }}>{team}</span>
                  <span style={{ color: C.muted, fontSize: 11, marginLeft: 'auto' }}>{d.matches} matches</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {[
                    { label: 'Runs', value: d.runs.toLocaleString(), color: C.gold },
                    { label: 'Wickets', value: d.wickets, color: C.teal },
                    { label: 'Sixes', value: d.sixes, color: C.orange },
                    { label: 'Fours', value: d.fours, color: C.purple },
                  ].map((stat, j) => (
                    <div key={j} style={{ background: C.bg, borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
                      <div style={{ color: C.muted, fontSize: 10, textTransform: 'uppercase', marginBottom: 3 }}>{stat.label}</div>
                      <div style={{ color: stat.color, fontWeight: 800, fontSize: 16, fontFamily: 'Georgia, serif' }}>{stat.value}</div>
                    </div>
                  ))}
                </div>
                {/* Contribution bars (runs share) */}
                {multiTeam && totals.runs > 0 && (
                  <div style={{ marginTop: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ color: C.muted, fontSize: 11 }}>Runs share</span>
                      <span style={{ color: color, fontSize: 11, fontWeight: 700 }}>{((d.runs / totals.runs) * 100).toFixed(0)}%</span>
                    </div>
                    <WinPctBar wins={d.runs} total={totals.runs} color={color} height={5} />
                  </div>
                )}
              </div>
            );
          })}
        </Card>

        {/* Charts */}
        {multiTeam && (
          <div>
            {totals.runs > 0 && (
              <Card style={{ marginBottom: 16 }}>
                <SectionTitle color={C.gold}>Runs by Franchise</SectionTitle>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={barDataRuns} barCategoryGap="25%">
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                    <XAxis dataKey="team" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <RTooltip contentStyle={{ background: '#1a2744', border: `1px solid ${C.border}`, borderRadius: 8 }} labelStyle={{ color: C.gold }} />
                    <Bar dataKey="runs" name="Runs" radius={[5,5,0,0]}>
                      {barDataRuns.map((d,i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}
            {totals.wickets > 0 && (
              <Card>
                <SectionTitle color={C.teal}>Wickets by Franchise</SectionTitle>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={barDataWkts} barCategoryGap="25%">
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                    <XAxis dataKey="team" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                    <RTooltip contentStyle={{ background: '#1a2744', border: `1px solid ${C.border}`, borderRadius: 8 }} labelStyle={{ color: C.teal }} />
                    <Bar dataKey="wickets" name="Wickets" radius={[5,5,0,0]}>
                      {barDataWkts.map((d,i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}
            {totals.wickets === 0 && (
              <Card>
                <SectionTitle>Notable Facts</SectionTitle>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ background: C.card2, borderRadius: 8, padding: '12px 14px', fontSize: 13, color: C.muted }}>
                    🏏 Played for <strong style={{ color: C.text }}>{entries.length}</strong> franchise{entries.length > 1 ? 's' : ''} across IPL career
                  </div>
                  <div style={{ background: C.card2, borderRadius: 8, padding: '12px 14px', fontSize: 13, color: C.muted }}>
                    💥 Hit <strong style={{ color: C.orange }}>{totals.sixes}</strong> sixes in {totals.matches} matches
                  </div>
                  <div style={{ background: C.card2, borderRadius: 8, padding: '12px 14px', fontSize: 13, color: C.muted }}>
                    🏆 Best franchise: <strong style={{ color: TEAM_META[entries[0][0]]?.color || C.gold }}>{TEAM_META[entries[0][0]]?.short || entries[0][0]}</strong> — {entries[0][1].runs.toLocaleString()} runs
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PlayerSearch({ onBack }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const allPlayers = useMemo(() => Object.keys(stats.playerFranchiseData).sort(), []);

  const suggestions = useMemo(() => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    return allPlayers.filter(p => p.toLowerCase().includes(q)).slice(0, 10);
  }, [query, allPlayers]);

  const featured = useMemo(() => {
    const topBatters = Object.entries(stats.playerFranchiseData)
      .map(([name, f]) => ({ name, runs: Object.values(f).reduce((s, d) => s + d.runs, 0) }))
      .sort((a, b) => b.runs - a.runs).slice(0, 5);
    const topBowlers = Object.entries(stats.playerFranchiseData)
      .map(([name, f]) => ({ name, wickets: Object.values(f).reduce((s, d) => s + d.wickets, 0) }))
      .sort((a, b) => b.wickets - a.wickets).slice(0, 5);
    return { topBatters, topBowlers };
  }, []);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', marginBottom: 8 }}>
        <span style={{ color: C.green }}>Player</span> Search
      </h1>
      <p style={{ color: C.muted, marginBottom: 28, fontSize: 14 }}>
        Search any of 462 players — stats grouped by franchise they played for
      </p>

      {/* Search bar */}
      <div style={{ position: 'relative', maxWidth: 520, marginBottom: 32 }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontSize: 18, pointerEvents: 'none' }}>🔍</span>
          <input
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(null); }}
            placeholder="Search player name (e.g. Kohli, Dhoni, Warner...)"
            style={{
              width: '100%', padding: '14px 16px 14px 46px',
              background: C.card, border: `1.5px solid ${query.length >= 2 ? C.gold : C.border}`,
              borderRadius: 12, color: C.text, fontSize: 15, outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = C.gold}
            onBlur={e => e.target.style.borderColor = query.length >= 2 ? C.gold : C.border}
          />
        </div>
        {suggestions.length > 0 && !selected && (
          <div style={{
            position: 'absolute', top: '105%', left: 0, right: 0, zIndex: 40,
            background: '#111827', border: `1px solid ${C.border}`, borderRadius: 12,
            overflow: 'hidden', boxShadow: '0 8px 32px #0008',
          }}>
            {suggestions.map((p, i) => {
              const franchises = stats.playerFranchiseData[p];
              const teams = Object.keys(franchises || {});
              return (
                <div key={i} onClick={() => { setSelected(p); setQuery(p); }}
                  style={{
                    padding: '12px 16px', cursor: 'pointer', borderBottom: `1px solid ${C.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = C.card2}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <span style={{ color: C.text, fontWeight: 600, fontSize: 14 }}>{p}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {teams.map(t => {
                      const tm = TEAM_META[t];
                      return tm ? (
                        <span key={t} style={{ fontSize: 10, fontWeight: 700, color: tm.color, background: `${tm.color}22`, padding: '2px 6px', borderRadius: 8 }}>
                          {tm.short}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected ? (
        <PlayerCard name={selected} onClose={() => { setSelected(null); setQuery(''); }} />
      ) : (
        /* Featured players */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <Card>
            <SectionTitle color={C.gold}>🏏 Most Runs — Quick Pick</SectionTitle>
            {featured.topBatters.map((p, i) => {
              const franchises = stats.playerFranchiseData[p.name];
              const primaryTeam = Object.entries(franchises || {}).sort((a,b) => b[1].runs - a[1].runs)[0]?.[0];
              const tm = TEAM_META[primaryTeam];
              return (
                <div key={i} onClick={() => { setSelected(p.name); setQuery(p.name); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: `1px solid ${C.border}`, cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <span style={{ color: C.muted, fontSize: 12, width: 18, fontFamily: 'monospace' }}>{i+1}</span>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: C.text }}>{p.name}</span>
                  <span style={{ color: C.gold, fontWeight: 800 }}>{p.runs.toLocaleString()}</span>
                  {tm && <span style={{ fontSize: 10, color: tm.color, fontWeight: 700, background: `${tm.color}22`, padding: '2px 6px', borderRadius: 8 }}>{tm.short}</span>}
                </div>
              );
            })}
          </Card>
          <Card>
            <SectionTitle color={C.teal}>🎳 Most Wickets — Quick Pick</SectionTitle>
            {featured.topBowlers.map((p, i) => {
              const franchises = stats.playerFranchiseData[p.name];
              const primaryTeam = Object.entries(franchises || {}).sort((a,b) => b[1].wickets - a[1].wickets)[0]?.[0];
              const tm = TEAM_META[primaryTeam];
              return (
                <div key={i} onClick={() => { setSelected(p.name); setQuery(p.name); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: `1px solid ${C.border}`, cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <span style={{ color: C.muted, fontSize: 12, width: 18, fontFamily: 'monospace' }}>{i+1}</span>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: C.text }}>{p.name}</span>
                  <span style={{ color: C.teal, fontWeight: 800 }}>{p.wickets} wkts</span>
                  {tm && <span style={{ fontSize: 10, color: tm.color, fontWeight: 700, background: `${tm.color}22`, padding: '2px 6px', borderRadius: 8 }}>{tm.short}</span>}
                </div>
              );
            })}
          </Card>
        </div>
      )}
    </div>
  );
}
