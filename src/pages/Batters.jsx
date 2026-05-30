import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Cell } from 'recharts';
import { C, TEAM_META, MAIN_TEAMS, ALL_SEASONS } from '../data/constants.js';
import { Card, SectionTitle, BackBtn, Tooltip, Tag } from '../components/UI.jsx';
import stats from '../data/stats.json';

export default function Batters({ onBack }) {
  const [teamFilter, setTeamFilter] = useState('All');
  const [metric, setMetric] = useState('runs');

  const metricLabel = { runs: 'Runs', sixes: 'Sixes', fours: 'Fours', matches: 'Matches' };

  const players = useMemo(() => {
    const out = [];
    for (const [name, franchises] of Object.entries(stats.playerFranchiseData)) {
      let runs = 0, sixes = 0, fours = 0, matches = 0, teams = [];
      for (const [team, d] of Object.entries(franchises)) {
        runs += d.runs; sixes += d.sixes; fours += d.fours; matches += d.matches;
        teams.push(team);
      }
      if (runs < 200) continue;
      const primaryTeam = Object.entries(franchises).sort((a,b) => b[1].runs - a[1].runs)[0]?.[0];
      out.push({ name, runs, sixes, fours, matches, teams, primaryTeam });
    }
    return out;
  }, []);

  const filtered = useMemo(() => {
    let p = players;
    if (teamFilter !== 'All') {
      p = players.filter(pl => pl.teams.includes(teamFilter));
    }
    return [...p].sort((a,b) => b[metric] - a[metric]).slice(0,15);
  }, [players, teamFilter, metric]);

  const maxVal = filtered[0]?.[metric] || 1;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', marginBottom: 8 }}>
        <span style={{ color: C.orange }}>Batting</span> Leaderboards
      </h1>
      <p style={{ color: C.muted, marginBottom: 24, fontSize: 14 }}>All-time career stats from ball-by-ball data</p>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 24, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['All', ...MAIN_TEAMS].map(t => {
            const m = t !== 'All' ? TEAM_META[t] : null;
            return (
              <Tag key={t} active={teamFilter === t} color={m?.color} onClick={() => setTeamFilter(t)}>
                {t === 'All' ? 'All Teams' : TEAM_META[t].short}
              </Tag>
            );
          })}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {Object.entries(metricLabel).map(([k,v]) => (
            <Tag key={k} active={metric === k} color={C.orange} onClick={() => setMetric(k)}>{v}</Tag>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Leaderboard list */}
        <Card>
          <SectionTitle color={C.orange}>Top 15 by {metricLabel[metric]}</SectionTitle>
          {filtered.map((p, i) => {
            const m = TEAM_META[p.primaryTeam];
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
                <span style={{ color: C.muted, fontSize: 11, width: 20, textAlign: 'right', fontFamily: 'monospace' }}>{i+1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}</span>
                    <span style={{ color: C.orange, fontWeight: 800, fontSize: 13 }}>
                      {p[metric].toLocaleString()} <span style={{ fontSize: 10, color: C.muted }}>{metricLabel[metric]}</span>
                    </span>
                  </div>
                  <div style={{ height: 4, background: C.border, borderRadius: 2 }}>
                    <div style={{ width: `${(p[metric]/maxVal)*100}%`, height: '100%', background: m?.color || C.orange, borderRadius: 2 }} />
                  </div>
                  <div style={{ marginTop: 3, display: 'flex', gap: 8, fontSize: 11, color: C.muted }}>
                    <span>{p.runs.toLocaleString()} runs</span>
                    <span>{p.sixes} 6s</span>
                    <span>{p.fours} 4s</span>
                    <span>{p.matches}m</span>
                    {p.teams.length > 1 && <span style={{ color: C.gold }}>+{p.teams.length-1} teams</span>}
                  </div>
                </div>
                <span style={{ fontSize: 10, color: m?.color || C.muted, width: 38, textAlign: 'right', fontWeight: 700 }}>{m?.short || '—'}</span>
              </div>
            );
          })}
        </Card>

        {/* Chart */}
        <Card>
          <SectionTitle color={C.orange}>{metricLabel[metric]} — Bar Chart</SectionTitle>
          <ResponsiveContainer width="100%" height={420}>
            <BarChart data={filtered} layout="vertical" barCategoryGap="12%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
              <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" width={90} tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<Tooltip />} />
              <Bar dataKey={metric} name={metricLabel[metric]} radius={[0,4,4,0]}>
                {filtered.map((p,i) => (
                  <Cell key={i} fill={TEAM_META[p.primaryTeam]?.color || C.orange} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
