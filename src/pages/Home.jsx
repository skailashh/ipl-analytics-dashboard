import { C, TEAM_META, MAIN_TEAMS } from '../data/constants.js';
import stats from '../data/stats.json';

const NAV_CARDS = [
  { id:'overview',   icon:'📊', title:'Overview',       desc:'Season history, toss stats, highest scores & key milestones', color: C.gold },
  { id:'teams',      icon:'🏟️', title:'Teams',           desc:'Franchise deep-dives — home/away, toss splits, season trends', color: '#1E90FF' },
  { id:'batters',    icon:'🏏', title:'Batters',         desc:'All-time run charts, six-hitters and batter leaderboards',     color: C.orange },
  { id:'bowlers',    icon:'🎳', title:'Bowlers',         desc:'Wicket-takers, economy kings and bowling breakdowns',          color: C.teal },
  { id:'h2h',        icon:'⚔️', title:'Head-to-Head',    desc:'Team vs team records, full rivalry matrix with filters',       color: C.purple },
  { id:'players',    icon:'🔍', title:'Player Search',   desc:'Search any player — career stats grouped by franchise',        color: C.green },
  { id:'records',    icon:'🏆', title:'Records',         desc:'All-time batting, bowling and tournament records',             color: C.red },
];

const TOTAL_MATCHES = stats.seasonData.reduce((a, s) => a + s.matches, 0);
const TOTAL_SEASONS = stats.seasonData.length;

export default function Home({ onNavigate }) {
  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #080C18 0%, #0d1535 40%, #12082a 100%)',
        borderBottom: `1px solid ${C.border}`,
        padding: '48px 40px 40px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -80, right: -80, width: 400, height: 400,
          background: `radial-gradient(circle, ${C.gold}15 0%, transparent 70%)`,
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: `linear-gradient(135deg, ${C.gold}, ${C.orange})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, boxShadow: `0 0 32px ${C.gold}44`,
            }}>🏆</div>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, fontFamily: 'Georgia, serif', letterSpacing: '-0.02em' }}>
                IPL <span style={{ color: C.gold }}>Analytics</span>
              </div>
              <div style={{ color: C.muted, fontSize: 14, marginTop: 2 }}>
                Ball-by-ball data from every IPL match ever played
              </div>
            </div>
          </div>

          {/* Quick stats bar */}
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {[
              { label: 'Total Matches', value: TOTAL_MATCHES.toLocaleString() },
              { label: 'Seasons', value: TOTAL_SEASONS },
              { label: 'Franchises', value: '10 active' },
              { label: 'Top Scorer', value: 'V Kohli — 8,671 runs' },
              { label: 'Top Wicket-Taker', value: 'YS Chahal — 229 wkts' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ color: C.muted, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</div>
                <div style={{ color: C.text, fontSize: 18, fontWeight: 700, fontFamily: 'Georgia, serif' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nav Cards */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 40px' }}>
        <div style={{ color: C.muted, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>
          Explore the data
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {NAV_CARDS.map(card => (
            <button key={card.id} onClick={() => onNavigate(card.id)} style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderLeft: `4px solid ${card.color}`,
              borderRadius: 14, padding: '22px 24px',
              textAlign: 'left', cursor: 'pointer',
              transition: 'all 0.2s', display: 'block', width: '100%',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = C.card2; e.currentTarget.style.borderColor = card.color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = C.card; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderLeftColor = card.color; }}
            >
              <div style={{ fontSize: 28, marginBottom: 10 }}>{card.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: C.text, marginBottom: 6 }}>{card.title}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{card.desc}</div>
            </button>
          ))}
        </div>

        {/* Team Quick Access */}
        <div style={{ marginTop: 48 }}>
          <div style={{ color: C.muted, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
            Quick team access
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {MAIN_TEAMS.map(team => {
              const m = TEAM_META[team];
              return (
                <button key={team} onClick={() => onNavigate('teams', { team })} style={{
                  padding: '10px 18px', borderRadius: 24,
                  border: `2px solid ${m.color}44`, background: `${m.color}11`,
                  color: C.text, cursor: 'pointer', fontSize: 13, fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.18s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = m.color; e.currentTarget.style.background = `${m.color}22`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${m.color}44`; e.currentTarget.style.background = `${m.color}11`; }}
                >
                  <span style={{ color: m.color, fontWeight: 900 }}>{m.short}</span>
                  <span style={{ color: C.muted, fontSize: 11 }}>{team.split(' ').slice(-1)[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
