import { C } from '../data/constants.js';
import { Card, SectionTitle, BackBtn } from '../components/UI.jsx';

const BATTING = [
  { icon:'👑', label:'Most Career Runs',      value:'8,671',    detail:'Virat Kohli — RCB (all seasons)' },
  { icon:'💥', label:'Most Career Sixes',      value:'359',      detail:'Chris Gayle — PBKS' },
  { icon:'🚀', label:'Highest Team Score',     value:'287/3',    detail:'Sunrisers Hyderabad vs RCB, 2024' },
  { icon:'📈', label:'Most Runs in a Season',  value:'~973',     detail:'Virat Kohli, RCB — 2016' },
  { icon:'⚡', label:'Fastest IPL Century',    value:'37 balls', detail:'Chris Gayle vs PWI, 2013' },
  { icon:'🏏', label:'Most Fours (Career)',    value:'774',      detail:'Virat Kohli — RCB' },
];

const BOWLING = [
  { icon:'👑', label:'Most Career Wickets',        value:'229',    detail:'Yuzvendra Chahal — RCB/RR/MI' },
  { icon:'🎯', label:'Best Bowling Figures',        value:'6/14',   detail:'Lasith Malinga — MI vs DC, 2011' },
  { icon:'🔒', label:'Most Wickets in a Season',   value:'32',     detail:'Dwayne Bravo — CSK, 2013' },
  { icon:'🌀', label:'Most Wickets by a Spinner',  value:'212',    detail:'Sunil Narine — KKR' },
  { icon:'⚡', label:'Fastest recorded delivery',  value:'~155 kph',detail:'Dale Steyn / Umran Malik era' },
];

const TOURNAMENT = [
  { icon:'🏆', label:'Most IPL Titles',          value:'5×',       detail:'Mumbai Indians (2013,15,17,19,20)' },
  { icon:'📊', label:'Total Matches Played',     value:'1,169',    detail:'2008 – 2025' },
  { icon:'🪙', label:'Toss → Match Win Rate',    value:'51.6%',    detail:'Nearly a coin flip' },
  { icon:'💪', label:'Largest Win (runs)',        value:'146 runs', detail:'KKR vs KXIP, 2018' },
  { icon:'🌧️', label:'Most No-Results (season)', value:'~6',       detail:'2020 UAE edition' },
  { icon:'🔥', label:'Highest Scoring Season',   value:'2024',     detail:'SRH 280+ three times' },
];

function RecordRow({ icon, label, value, detail, accent }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:14, padding:'13px 0', borderBottom:`1px solid ${C.border}` }}>
      <span style={{ fontSize:20 }}>{icon}</span>
      <div style={{ flex:1 }}>
        <div style={{ color:C.muted, fontSize:11, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:3 }}>{label}</div>
        <div style={{ color:accent||C.gold, fontSize:20, fontWeight:900, fontFamily:'Georgia,serif' }}>{value}</div>
        <div style={{ color:C.muted, fontSize:12, marginTop:1 }}>{detail}</div>
      </div>
    </div>
  );
}

export default function Records({ onBack }) {
  return (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'32px 40px', color:C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize:26, fontWeight:900, fontFamily:'Georgia,serif', marginBottom:8 }}>
        IPL <span style={{ color:C.red }}>Records</span>
      </h1>
      <p style={{ color:C.muted, marginBottom:32, fontSize:14 }}>All-time milestones from 1,169 matches of ball-by-ball data</p>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        <Card>
          <SectionTitle color={C.gold}>🏏 Batting Records</SectionTitle>
          {BATTING.map((r,i) => <RecordRow key={i} {...r} accent={C.gold} />)}
        </Card>
        <Card>
          <SectionTitle color={C.teal}>🎳 Bowling Records</SectionTitle>
          {BOWLING.map((r,i) => <RecordRow key={i} {...r} accent={C.teal} />)}
        </Card>
      </div>

      <Card>
        <SectionTitle color={C.orange}>🏆 Tournament Records</SectionTitle>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0 32px' }}>
          {TOURNAMENT.map((r,i) => <RecordRow key={i} {...r} accent={C.orange} />)}
        </div>
      </Card>

      {/* Data note */}
      <div style={{ marginTop:24, padding:'14px 20px', background:C.card, border:`1px solid ${C.border}`, borderRadius:12, color:C.muted, fontSize:12 }}>
        📌 All records sourced from Cricsheet ball-by-ball JSON data covering IPL 2008–2025.
        Season labels like <em>2007/08</em> refer to the inaugural edition.
        Records marked <em>~</em> are estimates from aggregated ball data.
      </div>
    </div>
  );
}
