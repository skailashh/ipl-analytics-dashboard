import { useState } from 'react';
import { C, TEAM_META, MAIN_TEAMS } from './data/constants.js';
import Home         from './pages/Home.jsx';
import Overview     from './pages/Overview.jsx';
import Teams        from './pages/Teams.jsx';
import Batters      from './pages/Batters.jsx';
import Bowlers      from './pages/Bowlers.jsx';
import H2H          from './pages/H2H.jsx';
import PlayerSearch from './pages/PlayerSearch.jsx';
import Records      from './pages/Records.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const [pageProps, setPageProps] = useState({});

  function navigate(to, props = {}) {
    setPage(to);
    setPageProps(props);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goHome() { navigate('home'); }

  const NAV_ITEMS = [
    { id:'overview',  label:'Overview'  },
    { id:'teams',     label:'Teams'     },
    { id:'batters',   label:'Batters'   },
    { id:'bowlers',   label:'Bowlers'   },
    { id:'h2h',       label:'H2H'       },
    { id:'players',   label:'Players'   },
    { id:'records',   label:'Records'   },
  ];

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.text }}>
      {/* Top nav bar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(8,12,24,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${C.border}`,
        padding: '0 32px',
        display: 'flex', alignItems: 'center', gap: 0, height: 52,
      }}>
        <button onClick={goHome} style={{
          display: 'flex', alignItems: 'center', gap: 10, marginRight: 32,
          background: 'none', border: 'none', cursor: 'pointer', padding: '0 4px',
        }}>
          <span style={{ fontSize: 20 }}>🏆</span>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 16, color: C.text }}>
            IPL <span style={{ color: C.gold }}>Analytics</span>
          </span>
        </button>

        <div style={{ display: 'flex', gap: 2 }}>
          {NAV_ITEMS.map(n => (
            <button key={n.id} onClick={() => navigate(n.id)} style={{
              padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: page === n.id ? `${C.gold}22` : 'transparent',
              color: page === n.id ? C.gold : C.muted,
              fontSize: 13, fontWeight: page === n.id ? 700 : 400,
              transition: 'all 0.15s', borderBottom: page === n.id ? `2px solid ${C.gold}` : '2px solid transparent',
            }}>
              {n.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Page content */}
      <div>
        {page === 'home'     && <Home     onNavigate={navigate} />}
        {page === 'overview' && <Overview onBack={goHome} />}
        {page === 'teams'    && <Teams    onBack={goHome} initialTeam={pageProps.team} />}
        {page === 'batters'  && <Batters  onBack={goHome} />}
        {page === 'bowlers'  && <Bowlers  onBack={goHome} />}
        {page === 'h2h'      && <H2H      onBack={goHome} />}
        {page === 'players'  && <PlayerSearch onBack={goHome} />}
        {page === 'records'  && <Records  onBack={goHome} />}
      </div>
    </div>
  );
}
