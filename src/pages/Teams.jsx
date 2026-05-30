import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';
import { C, TEAM_META, MAIN_TEAMS, ALL_SEASONS } from '../data/constants.js';
import { Card, SectionTitle, StatPill, BackBtn, Tooltip, WinPctBar, Tag } from '../components/UI.jsx';
import SeasonFilter from '../components/SeasonFilter.jsx';
import { filterSeasons, pct, getSeasonTimeline } from '../components/filterUtils.js';
import stats from '../data/stats.json';

function TeamDetail({ team, onBack }) {
  const m = TEAM_META[team];
  const [sf, setSf] = useState({ from: ALL_SEASONS[0], to: ALL_SEASONS[ALL_SEASONS.length-1] });

  const agg = useMemo(() => filterSeasons(stats.teamSeasonData, team, sf), [team, sf]);
  const timeline = useMemo(() => getSeasonTimeline(stats.teamSeasonData, team).map(s => ({
    ...s, season: s.season, winPct: s.matches > 0 ? +((s.wins/s.matches)*100).toFixed(1) : 0,
    homePct: s.home_matches > 0 ? +((s.home_wins/s.home_matches)*100).toFixed(1) : null,
    awayPct: s.away_matches > 0 ? +((s.away_wins/s.away_matches)*100).toFixed(1) : null,
  })), [team]);

  const filteredTimeline = useMemo(() => {
    const fi = ALL_SEASONS.indexOf(sf.from), ti = ALL_SEASONS.indexOf(sf.to);
    return timeline.filter(s => {
      const si = ALL_SEASONS.indexOf(s.season);
      return si >= fi && si <= ti;
    });
  }, [timeline, sf]);

  const teamPlayers = useMemo(() => {
    const batters = [], bowlers = [];
    for (const [player, franchises] of Object.entries(stats.playerFranchiseData)) {
      const fd = franchises[team];
      if (!fd) continue;
      if (fd.runs >= 100) batters.push({ name: player, ...fd });
      if (fd.wickets >= 5) bowlers.push({ name: player, ...fd });
    }
    batters.sort((a,b) => b.runs - a.runs);
    bowlers.sort((a,b) => b.wickets - a.wickets);
    return { batters: batters.slice(0,8), bowlers: bowlers.slice(0,8) };
  }, [team]);

  const tw = agg.toss_win_match_win, tm = agg.toss_win_matches;
  const tl = agg.toss_loss_match_win, tlm = agg.toss_loss_matches;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />

      {/* Team header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${m.color}22`, border: `2px solid ${m.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{m.emoji}</div>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', color: m.color }}>{team}</h1>
            <div style={{ color: C.muted, fontSize: 13 }}>Franchise deep-dive</div>
          </div>
        </div>
        <SeasonFilter value={sf} onChange={setSf} />
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
        <StatPill label="Matches" value={agg.matches} accent={m.color} />
        <StatPill label="Wins" value={agg.wins} accent={m.color} />
        <StatPill label="Win %" value={pct(agg.wins, agg.matches)} accent={m.color} />
        <StatPill label="Home W%" value={pct(agg.home_wins, agg.home_matches)} accent={C.teal} />
        <StatPill label="Away W%" value={pct(agg.away_wins, agg.away_matches)} accent={C.orange} />
      </div>

      {/* Home vs Away + Toss breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <Card>
          <SectionTitle color={m.color}>🏠 Home vs Away Performance</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: '🏠 Home', wins: agg.home_wins, matches: agg.home_matches, color: C.teal },
              { label: '✈️ Away', wins: agg.away_wins, matches: agg.away_matches, color: C.orange },
              { label: '📊 Overall', wins: agg.wins, matches: agg.matches, color: m.color },
            ].map(r => (
              <div key={r.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ color: C.text, fontSize: 13, fontWeight: 600 }}>{r.label}</span>
                  <span style={{ color: r.color, fontWeight: 800, fontSize: 13 }}>
                    {r.wins}W / {r.matches}M — {pct(r.wins, r.matches)}
                  </span>
                </div>
                <WinPctBar wins={r.wins} total={r.matches} color={r.color} height={8} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle color={m.color}>🪙 Toss Impact on Results</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: '✅ Won toss → won match', wins: tw, matches: tm, color: C.green },
              { label: '✅ Won toss → lost match', wins: tm - tw, matches: tm, color: C.red },
              { label: '❌ Lost toss → won match', wins: tl, matches: tlm, color: C.teal },
              { label: '❌ Lost toss → lost match', wins: tlm - tl, matches: tlm, color: C.muted },
            ].map(r => (
              <div key={r.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: C.muted, fontSize: 12 }}>{r.label}</span>
                  <span style={{ color: r.color, fontWeight: 700, fontSize: 12 }}>{r.wins}/{r.matches}</span>
                </div>
                <WinPctBar wins={r.wins} total={r.matches} color={r.color} height={5} />
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: '10px 14px', background: C.card2, borderRadius: 8, fontSize: 12 }}>
            <span style={{ color: C.muted }}>Won toss win%: </span>
            <strong style={{ color: C.gold }}>{pct(tw, tm)}</strong>
            <span style={{ color: C.muted, marginLeft: 16 }}>Lost toss win%: </span>
            <strong style={{ color: C.teal }}>{pct(tl, tlm)}</strong>
          </div>
        </Card>
      </div>

      {/* Season timeline chart */}
      <Card style={{ marginBottom: 20 }}>
        <SectionTitle>Season-by-Season Win %</SectionTitle>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={filteredTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="season" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} domain={[0,100]} unit="%" />
            <RTooltip content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0]?.payload;
              return (
                <div style={{ background: '#1a2744', border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 14px' }}>
                  <div style={{ color: C.gold, fontWeight: 700, marginBottom: 4 }}>{label}</div>
                  <div style={{ color: m.color, fontSize: 13 }}>Win %: {d?.winPct}%</div>
                  <div style={{ color: C.muted, fontSize: 12 }}>W/M: {d?.wins}/{d?.matches}</div>
                  {d?.home_matches > 0 && <div style={{ color: C.teal, fontSize: 12 }}>Home: {d?.home_wins}/{d?.home_matches}</div>}
                  {d?.away_matches > 0 && <div style={{ color: C.orange, fontSize: 12 }}>Away: {d?.away_wins}/{d?.away_matches}</div>}
                </div>
              );
            }} />
            <Line type="monotone" dataKey="winPct" stroke={m.color} strokeWidth={2.5} dot={{ fill: m.color, r: 4 }} name="Win %" />
            <Line type="monotone" dataKey="homePct" stroke={C.teal} strokeWidth={1.5} strokeDasharray="4 2" dot={false} name="Home %" />
            <Line type="monotone" dataKey="awayPct" stroke={C.orange} strokeWidth={1.5} strokeDasharray="4 2" dot={false} name="Away %" />
          </LineChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 20, marginTop: 10, justifyContent: 'center' }}>
          {[{ color: m.color, label: 'Overall Win%' }, { color: C.teal, label: 'Home Win%' }, { color: C.orange, label: 'Away Win%' }].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
              <div style={{ width: 20, height: 2, background: l.color }} />
              <span style={{ color: C.muted }}>{l.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Top players for this franchise */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card>
          <SectionTitle>🏏 Top Batters for {TEAM_META[team].short}</SectionTitle>
          {teamPlayers.batters.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ color: C.muted, fontSize: 11, width: 18, textAlign: 'right', fontFamily: 'monospace' }}>{i+1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}</span>
                  <span style={{ color: m.color, fontWeight: 800, fontSize: 13 }}>{p.runs.toLocaleString()} runs</span>
                </div>
                <div style={{ display: 'flex', gap: 12, fontSize: 11, color: C.muted }}>
                  <span>{p.matches} matches</span>
                  <span>{p.sixes} sixes</span>
                  <span>{p.fours} fours</span>
                </div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle>🎳 Top Bowlers for {TEAM_META[team].short}</SectionTitle>
          {teamPlayers.bowlers.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ color: C.muted, fontSize: 11, width: 18, textAlign: 'right', fontFamily: 'monospace' }}>{i+1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}</span>
                  <span style={{ color: C.teal, fontWeight: 800, fontSize: 13 }}>{p.wickets} wkts</span>
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>{p.matches} matches</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export default function Teams({ initialTeam, onBack }) {
  const [selectedTeam, setSelectedTeam] = useState(initialTeam || null);
  const [sf, setSf] = useState({ from: ALL_SEASONS[0], to: ALL_SEASONS[ALL_SEASONS.length-1] });

  if (selectedTeam) return <TeamDetail team={selectedTeam} onBack={() => setSelectedTeam(null)} />;

  const teamStats = useMemo(() => MAIN_TEAMS.map(team => {
    const agg = filterSeasons(stats.teamSeasonData, team, sf);
    const m = TEAM_META[team];
    return { team, ...agg, winPct: agg.matches > 0 ? +((agg.wins/agg.matches)*100).toFixed(1) : 0, color: m.color, short: m.short, emoji: m.emoji };
  }).sort((a,b) => b.wins - a.wins), [sf]);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif' }}>
            Teams <span style={{ color: C.gold }}>Overview</span>
          </h1>
          <p style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>Click any team to dive deeper</p>
        </div>
        <SeasonFilter value={sf} onChange={setSf} />
      </div>

      {/* Top 5 cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 24 }}>
        {teamStats.slice(0,5).map((t,i) => (
          <button key={t.team} onClick={() => setSelectedTeam(t.team)} style={{
            background: C.card, border: `1px solid ${C.border}`, borderTop: `4px solid ${t.color}`,
            borderRadius: 14, padding: '18px 14px', textAlign: 'center', cursor: 'pointer',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.card2; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.card; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ fontSize: 22, marginBottom: 4 }}>{t.emoji}</div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 6, fontWeight: 600 }}>{t.short}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: t.color, fontFamily: 'Georgia, serif' }}>{t.wins}</div>
            <div style={{ fontSize: 11, color: C.muted }}>wins</div>
            <div style={{ fontSize: 12, color: C.text, marginTop: 4, fontWeight: 700 }}>{t.winPct}%</div>
            <div style={{ fontSize: 11, color: C.muted }}>{t.matches} played</div>
          </button>
        ))}
      </div>

      {/* Full table + chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <Card>
          <SectionTitle>All Teams — Wins Comparison</SectionTitle>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={teamStats} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="short" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const d = teamStats.find(t => t.short === label);
                return (
                  <div style={{ background: '#1a2744', border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 14px' }}>
                    <div style={{ color: d?.color, fontWeight: 700, marginBottom: 4 }}>{d?.team}</div>
                    <div style={{ fontSize: 13, color: C.text }}>Wins: {d?.wins} / {d?.matches}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>Win rate: {d?.winPct}%</div>
                  </div>
                );
              }} />
              <Bar dataKey="wins" radius={[5,5,0,0]} onClick={(d) => setSelectedTeam(teamStats.find(t => t.short === d.short)?.team)}>
                {teamStats.map((t,i) => <Cell key={i} fill={t.color} style={{ cursor: 'pointer' }} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', color: C.muted, fontSize: 11, marginTop: 8 }}>Click a bar to drill into that franchise</div>
        </Card>

        <Card>
          <SectionTitle>Win Rate Ranking</SectionTitle>
          {[...teamStats].sort((a,b) => b.winPct - a.winPct).map((t,i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: `1px solid ${C.border}`, cursor: 'pointer' }}
              onClick={() => setSelectedTeam(t.team)}>
              <span style={{ color: C.muted, fontSize: 11, width: 16 }}>{i+1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: C.text, fontWeight: 600 }}>{t.short}</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: t.color }}>{t.winPct}%</span>
                </div>
                <WinPctBar wins={t.wins} total={t.matches} color={t.color} height={4} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
