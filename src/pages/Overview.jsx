import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { C } from '../data/constants.js';
import { Card, SectionTitle, StatPill, BackBtn, Tooltip } from '../components/UI.jsx';
import stats from '../data/stats.json';

export default function Overview({ onBack }) {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 40px', color: C.text }}>
      <BackBtn onClick={onBack} />
      <h1 style={{ fontSize: 26, fontWeight: 900, fontFamily: 'Georgia, serif', marginBottom: 8 }}>
        IPL <span style={{ color: C.gold }}>Overview</span>
      </h1>
      <p style={{ color: C.muted, marginBottom: 32, fontSize: 14 }}>1,169 matches across 18 seasons of ball-by-ball data</p>

      {/* Key stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        <StatPill label="Total Matches" value="1,169" accent={C.gold} />
        <StatPill label="Seasons Played" value="18" accent={C.orange} />
        <StatPill label="Top Run Scorer" value="8,671" accent={C.teal} />
        <StatPill label="Top Wicket-Taker" value="229" accent={C.purple} />
      </div>

      {/* Matches per season */}
      <Card style={{ marginBottom: 20 }}>
        <SectionTitle>Matches Per Season</SectionTitle>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart data={stats.seasonData} barCategoryGap="18%">
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="season" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 90]} />
            <RTooltip content={<Tooltip />} />
            <Bar dataKey="matches" radius={[4,4,0,0]}>
              {stats.seasonData.map((e,i) => (
                <Cell key={i} fill={e.season==='2025' ? C.gold : e.matches>=74 ? C.orange : '#1A3A5C'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Toss */}
        <Card>
          <SectionTitle>Toss Win → Match Win?</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie data={[{v:591},{v:555}]} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={4} dataKey="v">
                  <Cell fill={C.teal} />
                  <Cell fill={C.red} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div>
              {[{label:'Toss winner won match',val:591,color:C.teal},{label:'Toss winner lost match',val:555,color:C.red}].map(d=>(
                <div key={d.label} style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                  <div style={{width:12,height:12,borderRadius:'50%',background:d.color,flexShrink:0}}/>
                  <div>
                    <div style={{color:C.muted,fontSize:12}}>{d.label}</div>
                    <div style={{color:d.color,fontSize:20,fontWeight:900,fontFamily:'Georgia,serif'}}>{d.val}</div>
                  </div>
                </div>
              ))}
              <div style={{color:C.muted,fontSize:12,marginTop:4}}>
                Toss advantage: <strong style={{color:C.teal}}>51.6%</strong> — almost a coin flip
              </div>
            </div>
          </div>
        </Card>

        {/* Highest scores */}
        <Card>
          <SectionTitle>🚀 Highest Team Innings Scores</SectionTitle>
          {stats.highestScores.map((s,i)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 0',borderBottom:`1px solid ${C.border}`}}>
              <span style={{color:C.muted,fontFamily:'monospace',fontSize:12,width:20}}>#{i+1}</span>
              <div style={{flex:1}}>
                <span style={{fontSize:22,fontWeight:900,color:i===0?C.gold:C.text,fontFamily:'Georgia,serif'}}>{s.score}</span>
                <span style={{color:C.orange,fontWeight:700,marginLeft:12,fontSize:14}}>{s.team}</span>
              </div>
              <span style={{color:C.muted,fontSize:12}}>{s.year}</span>
            </div>
          ))}
          <div style={{color:C.muted,fontSize:12,marginTop:10,textAlign:'center'}}>SRH own 4 of the top 5 — 2024–25 era dominance</div>
        </Card>
      </div>
    </div>
  );
}
