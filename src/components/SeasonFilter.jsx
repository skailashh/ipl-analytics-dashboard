import { useState } from 'react';
import { C, ALL_SEASONS } from '../data/constants.js';

export default function SeasonFilter({ value, onChange }) {
  // value = { from, to } season indices
  const [open, setOpen] = useState(false);
  const fromIdx = ALL_SEASONS.indexOf(value.from);
  const toIdx = ALL_SEASONS.indexOf(value.to);
  const label = value.from === ALL_SEASONS[0] && value.to === ALL_SEASONS[ALL_SEASONS.length - 1]
    ? 'All Seasons'
    : `${value.from} – ${value.to}`;

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen(o => !o)} style={{
        padding: '8px 16px', borderRadius: 10, border: `1px solid ${open ? C.gold : C.border}`,
        background: C.card2, color: open ? C.gold : C.muted, cursor: 'pointer',
        fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8,
        transition: 'all 0.2s',
      }}>
        📅 {label} ▾
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '110%', left: 0, zIndex: 50,
          background: '#111827', border: `1px solid ${C.border}`, borderRadius: 12,
          padding: 16, minWidth: 260, boxShadow: '0 8px 32px #0008',
        }}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: C.muted, fontSize: 11, marginBottom: 6 }}>FROM</div>
              <select value={value.from} onChange={e => onChange({ ...value, from: e.target.value })}
                style={{ width: '100%', padding: '6px 10px', background: C.card2, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 13 }}>
                {ALL_SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: C.muted, fontSize: 11, marginBottom: 6 }}>TO</div>
              <select value={value.to} onChange={e => onChange({ ...value, to: e.target.value })}
                style={{ width: '100%', padding: '6px 10px', background: C.card2, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 13 }}>
                {ALL_SEASONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { label: 'All time', from: ALL_SEASONS[0], to: ALL_SEASONS[ALL_SEASONS.length - 1] },
              { label: 'Last 5', from: ALL_SEASONS[ALL_SEASONS.length - 5], to: ALL_SEASONS[ALL_SEASONS.length - 1] },
              { label: '2020s', from: '2020/21', to: '2025' },
              { label: '2015–19', from: '2015', to: '2019' },
            ].map(p => (
              <button key={p.label} onClick={() => { onChange({ from: p.from, to: p.to }); setOpen(false); }} style={{
                padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600,
                background: C.border, border: 'none', color: C.muted, cursor: 'pointer',
              }}>
                {p.label}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(false)} style={{
            marginTop: 12, width: '100%', padding: '7px', background: C.gold, border: 'none',
            borderRadius: 8, color: '#000', fontWeight: 700, cursor: 'pointer', fontSize: 13,
          }}>Apply</button>
        </div>
      )}
    </div>
  );
}
