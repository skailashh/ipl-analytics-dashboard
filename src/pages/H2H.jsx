import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { C, TEAM_META, MAIN_TEAMS } from '../data/constants.js';
import { Card, SectionTitle, BackBtn, WinPctBar, HeatCell } from '../components/UI.jsx';
import stats from '../data/stats.json';

export default function H2H({ onBack }) {
  const [selected, setSelected] = useState('Mumbai Indians');
  const [hovered, setHovered] = useState(null);
  const m = TEAM_META[selected];
  const teamData = stats.h2hData[selected] || {};
  const opponents = MAIN_TEAMS.filter(t => t !== selected);

  const barData = opponents.map(opp => {
    const d = teamData[opp] || { wins: 0, matches: 0 };
    return {
      opp: TEAM_META[opp].short, fullName: opp,
      wins: d.wins, losses: d.matches - d.wins, matches: d.matches,
      winPct: d.matches > 0 ? +((d.wins/d.matches)*100).toFixed(0) : 0,
      color: TEAM_META[opp].color,
    };
  }).sort((a,b) => b.winPct - a.winPct);

  const totalW = barData.reduce((s,d) => s+d.wins, 0);
  const totalM = barData.reduce((s,d) => s+d.matches, 0);
  const overallPct = totalM > 0 ? ((totalW/totalM)*100).toFixed(1) : 0;
  const best = barData[0];
  const toughest = barData[barData.length-1];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', marginBottom: 24 }}>
        Head-to-<span style={{ color: C.purple }}>Head</span> Records
      </h1>

      {/* Team selector */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: C.muted, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Select franchise</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {MAIN_TEAMS.map(team => {
            const tm = TEAM_META[team];
            const isActive = selected === team;
            return (
              <button key={team} onClick={() => setSelected(team)} style={{
                padding: '9px 18px', borderRadius: 22,
                border: `2px solid ${isActive ? tm.color : C.border}`,
                background: isActive ? `${tm.color}22` : 'transparent',
                color: isActive ? C.text : C.muted,
                cursor: 'pointer', fontSize: 13, fontWeight: isActive ? 700 : 400,
                transition: 'all 0.18s',
              }}>
                <span style={{ color: tm.color, fontWeight: 900 }}>{tm.short}</span>
                <span style={{ fontSize: 11, opacity: 0.7, marginLeft: 4 }}>{team.split(' ').slice(-1)[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 22 }}>
        {[
          { label: 'H2H Wins', value: totalW, sub: `out of ${totalM}`, color: m.color },
          { label: 'Overall Win Rate', value: `${overallPct}%`, sub: 'vs all opponents', color: C.teal },
          { label: 'Best vs', value: best?.opp, sub: `${best?.wins}W–${best?.losses}L (${best?.winPct}%)`, color: C.green },
          { label: 'Toughest', value: toughest?.opp, sub: `${toughest?.wins}W–${toughest?.losses}L (${toughest?.winPct}%)`, color: C.red },
        ].map((card, i) => (
          <div key={i} style={{ background: C.card, border: `1px solid ${card.color}44`, borderTop: `3px solid ${card.color}`, borderRadius: 14, padding: '16px 20px' }}>
            <div style={{ color: C.muted, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{card.label}</div>
            <div style={{ color: card.color, fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif' }}>{card.value}</div>
            <div style={{ color: C.muted, fontSize: 12 }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Stacked bar + win% bars */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20, marginBottom: 20 }}>
        <Card>
          <SectionTitle>{m.short} — Wins vs Losses</SectionTitle>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="opp" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const d = barData.find(b => b.opp === label);
                return (
                  <div style={{ background:'#1a2744', border:`1px solid ${C.border}`, borderRadius:8, padding:'10px 14px' }}>
                    <div style={{ color:C.gold, fontWeight:700, marginBottom:4 }}>{d?.fullName}</div>
                    <div style={{ color:C.green, fontSize:13 }}>✅ Wins: {d?.wins}</div>
                    <div style={{ color:C.red, fontSize:13 }}>❌ Losses: {d?.losses}</div>
                    <div style={{ color:C.muted, fontSize:12, marginTop:4 }}>Win rate: {d?.winPct}%</div>
                  </div>
                );
              }} />
              <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }} />
              <Bar dataKey="wins" name="Wins" stackId="a" fill={m.color} />
              <Bar dataKey="losses" name="Losses" stackId="a" fill={C.border} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle>Win % vs Each Opponent</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {barData.map((d,i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 36, fontSize: 12, color: C.muted, textAlign: 'right' }}>{d.opp}</span>
                <div style={{ flex: 1, height: 24, background: C.border, borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    width: `${d.winPct}%`, height: '100%',
                    background: d.winPct >= 60 ? C.teal : d.winPct >= 50 ? m.color : C.red,
                    borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 6,
                  }}>
                    <span style={{ fontSize: 10, color: '#fff', fontWeight: 700 }}>{d.winPct}%</span>
                  </div>
                </div>
                <span style={{ fontSize: 11, color: C.muted, width: 50 }}>{d.wins}W/{d.matches}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Full Heatmap Matrix */}
      <Card>
        <SectionTitle>Full H2H Matrix — All Teams</SectionTitle>
        <p style={{ color: C.muted, fontSize: 12, marginBottom: 16 }}>Each cell: wins / total. Row team vs column team. Hover for details.</p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'separate', borderSpacing: 3, fontSize: 11 }}>
            <thead>
              <tr>
                <th style={{ padding:'8px 6px', color:C.muted, textAlign:'left', minWidth:40 }}></th>
                {MAIN_TEAMS.map(t => (
                  <th key={t} style={{ padding:'4px 6px', color:TEAM_META[t].color, textAlign:'center', fontWeight:700, minWidth:44 }}>
                    {TEAM_META[t].short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MAIN_TEAMS.map(rowTeam => (
                <tr key={rowTeam}>
                  <td style={{ padding:'4px 8px', color:TEAM_META[rowTeam].color, fontWeight:700, whiteSpace:'nowrap', fontSize:11 }}>
                    {TEAM_META[rowTeam].short}
                  </td>
                  {MAIN_TEAMS.map(colTeam => {
                    if (rowTeam === colTeam) return (
                      <td key={colTeam} style={{ background:C.card2, textAlign:'center', padding:6, borderRadius:4, minWidth:42 }}>
                        <span style={{ color:C.border }}>—</span>
                      </td>
                    );
                    const d = stats.h2hData[rowTeam]?.[colTeam];
                    const key = `${rowTeam}-${colTeam}`;
                    return (
                      <HeatCell key={colTeam}
                        wins={d?.wins} matches={d?.matches}
                        teamColor={TEAM_META[rowTeam].color}
                        isHovered={hovered === key}
                        onHover={() => setHovered(key)}
                        onLeave={() => setHovered(null)}
                      />
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ display:'flex', gap:20, marginTop:14, fontSize:11, flexWrap:'wrap' }}>
          {[
            { bg:`${C.teal}44`, label:'Dominant (≥65%)', color:C.teal },
            { bg:`${C.gold}33`, label:'Winning (50–64%)', color:C.text },
            { bg:C.card2, label:'Close (35–49%)', color:C.muted },
            { bg:`${C.red}33`, label:'Struggling (<35%)', color:C.red },
          ].map(l => (
            <div key={l.label} style={{ display:'flex', alignItems:'center', gap:6 }}>
              <div style={{ width:14, height:14, borderRadius:3, background:l.bg }} />
              <span style={{ color:l.color }}>{l.label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
