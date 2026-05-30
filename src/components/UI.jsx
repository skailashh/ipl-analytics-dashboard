import { C } from '../data/constants.js';

export const Card = ({ children, style = {} }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 24, ...style }}>
    {children}
  </div>
);

export const SectionTitle = ({ children, color }) => (
  <h3 style={{ margin: '0 0 18px', color: color || C.gold, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
    {children}
  </h3>
);

export const StatPill = ({ label, value, accent, style = {} }) => (
  <div style={{
    background: C.card2, border: `1px solid ${accent || C.border}`,
    borderTop: `3px solid ${accent || C.gold}`, borderRadius: 12,
    padding: '14px 18px', ...style,
  }}>
    <div style={{ color: C.muted, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{label}</div>
    <div style={{ color: C.text, fontSize: 24, fontWeight: 900, fontFamily: 'Georgia, serif' }}>{value}</div>
  </div>
);

export const Tag = ({ children, color, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
    border: `1.5px solid ${active ? color || C.gold : C.border}`,
    background: active ? `${color || C.gold}22` : 'transparent',
    color: active ? C.text : C.muted, transition: 'all 0.18s',
  }}>
    {children}
  </button>
);

export const BackBtn = ({ onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px',
    background: C.card2, border: `1px solid ${C.border}`, borderRadius: 10,
    color: C.muted, fontSize: 13, cursor: 'pointer', marginBottom: 24,
    transition: 'color 0.2s',
  }}
    onMouseEnter={e => e.currentTarget.style.color = C.text}
    onMouseLeave={e => e.currentTarget.style.color = C.muted}
  >
    ← Back
  </button>
);

export const Tooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#1a2744', border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 14px' }}>
      <p style={{ color: C.gold, fontWeight: 700, marginBottom: 4, fontSize: 13 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || C.text, margin: '2px 0', fontSize: 12 }}>
          {p.name}: <strong>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export const WinPctBar = ({ wins, total, color, height = 6 }) => {
  const pct = total > 0 ? (wins / total) * 100 : 0;
  return (
    <div style={{ height, background: C.border, borderRadius: height, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color || C.gold, borderRadius: height, transition: 'width 0.8s ease' }} />
    </div>
  );
};

export const HeatCell = ({ wins, matches, rowTeam, colTeam, teamColor, isHovered, onHover, onLeave }) => {
  if (!matches) return <td style={{ padding: '6px 4px', textAlign: 'center' }}><span style={{ color: C.border }}>—</span></td>;
  const pct = wins / matches;
  const bg = pct >= 0.65 ? `${C.teal}44` : pct >= 0.5 ? `${teamColor}33` : pct >= 0.35 ? C.card2 : `${C.red}33`;
  const clr = pct >= 0.65 ? C.teal : pct >= 0.5 ? C.text : pct >= 0.35 ? C.muted : C.red;
  return (
    <td onMouseEnter={onHover} onMouseLeave={onLeave} style={{
      background: isHovered ? `${C.gold}33` : bg, textAlign: 'center',
      padding: '7px 3px', borderRadius: 4, cursor: 'default',
      border: `1px solid ${isHovered ? C.gold : 'transparent'}`,
      transition: 'background 0.15s', position: 'relative', minWidth: 42,
    }}>
      <span style={{ color: clr, fontSize: 11, fontWeight: pct > 0.5 ? 700 : 400 }}>{wins}/{matches}</span>
    </td>
  );
};
