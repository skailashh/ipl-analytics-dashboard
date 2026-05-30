import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Cell } from 'recharts';
import { C, TEAM_META, MAIN_TEAMS } from '../data/constants.js';
import { Card, SectionTitle, BackBtn, Tooltip, Tag } from '../components/UI.jsx';
import stats from '../data/stats.json';

export default function Bowlers({ onBack }) {
  const [teamFilter, setTeamFilter] = useState('All');

  const players = useMemo(() => {
    const out = [];
    for (const [name, franchises] of Object.entries(stats.playerFranchiseData)) {
      let wickets = 0, runs = 0, matches = 0, teams = [];
      for (const [team, d] of Object.entries(franchises)) {
        wickets += d.wickets; runs += d.runs; matches += d.matches; teams.push(team);
      }
      if (wickets < 10) continue;
      const primaryTeam = Object.entries(franchises).sort((a,b) => b[1].wickets - a[1].wickets)[0]?.[0];
      out.push({ name, wickets, runs, matches, teams, primaryTeam });
    }
    return out;
  }, []);

  const filtered = useMemo(() => {
    let p = players;
    if (teamFilter !== 'All') p = p.filter(pl => pl.teams.includes(teamFilter));
    return [...p].sort((a,b) => b.wickets - a.wickets).slice(0,15);
  }, [players, teamFilter]);

  const maxW = filtered[0]?.wickets || 1;

  const insights = [
    { icon:'👑', text:'YS Chahal leads all-time with 229 wickets across RCB, RR & MI' },
    { icon:'⚡', text:'JJ Bumrah — 203 wickets, master of death bowling' },
    { icon:'🌀', text:'SP Narine: 212 wickets as a mystery spinner at KKR' },
    { icon:'🎯', text:'DJ Bravo: 207 wickets — CSK\'s all-time match-winner' },
    { icon:'🏏', text:'RA Jadeja: 179 wickets + crucial lower-order contributions' },
    { icon:'🔥', text:'SL Malinga: 188 wickets — yorker king for MI' },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', marginBottom: 8 }}>
        <span style={{ color: C.teal }}>Bowling</span> Leaderboards
      </h1>
      <p style={{ color: C.muted, marginBottom: 24, fontSize: 14 }}>All-time wicket-takers from 1,169 IPL matches</p>

      {/* Team filter */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 24 }}>
        {['All', ...MAIN_TEAMS].map(t => (
          <Tag key={t} active={teamFilter === t} color={t !== 'All' ? TEAM_META[t].color : C.teal} onClick={() => setTeamFilter(t)}>
            {t === 'All' ? 'All Teams' : TEAM_META[t].short}
          </Tag>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card>
          <SectionTitle color={C.teal}>Top 15 Wicket-Takers</SectionTitle>
          {filtered.map((p, i) => {
            const m = TEAM_META[p.primaryTeam];
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
                <span style={{ color: C.muted, fontSize: 11, width: 20, textAlign: 'right', fontFamily: 'monospace' }}>{i+1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}</span>
                    <span style={{ color: C.teal, fontWeight: 800, fontSize: 13 }}>
                      {p.wickets} <span style={{ fontSize: 10, color: C.muted }}>wkts</span>
                    </span>
                  </div>
                  <div style={{ height: 4, background: C.border, borderRadius: 2 }}>
                    <div style={{ width: `${(p.wickets/maxW)*100}%`, height: '100%', background: m?.color || C.teal, borderRadius: 2 }} />
                  </div>
                  <div style={{ marginTop: 3, display: 'flex', gap: 8, fontSize: 11, color: C.muted }}>
                    <span>{p.matches}m</span>
                    {p.teams.length > 1 && <span style={{ color: C.gold }}>{p.teams.length} franchises</span>}
                  </div>
                </div>
                <span style={{ fontSize: 10, color: m?.color || C.muted, width: 38, textAlign: 'right', fontWeight: 700 }}>{m?.short || '—'}</span>
              </div>
            );
          })}
        </Card>

        <div>
          <Card style={{ marginBottom: 20 }}>
            <SectionTitle color={C.teal}>Wickets Chart</SectionTitle>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filtered} layout="vertical" barCategoryGap="12%">
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
                <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" width={95} tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <RTooltip content={<Tooltip />} />
                <Bar dataKey="wickets" name="Wickets" radius={[0,4,4,0]}>
                  {filtered.map((p,i) => <Cell key={i} fill={TEAM_META[p.primaryTeam]?.color || C.teal} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <SectionTitle>Bowling Insights</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {insights.map((item,i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 12px', background: C.card2, borderRadius: 8, fontSize: 13 }}>
                  <span>{item.icon}</span>
                  <span style={{ color: C.muted, lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
