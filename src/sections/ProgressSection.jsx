import React from 'react';
import Card from '../components/Card';
import ProgressRing from '../components/ProgressRing';

const MILESTONES = [
  { label: 'Week 1', desc: 'Set your baseline', done: true },
  { label: 'Week 2', desc: 'Hit protein goals 5x', done: true },
  { label: 'Week 3', desc: 'Log every meal', done: true },
  { label: 'Week 4', desc: 'Reach target weight', done: false },
];

const ProgressSection = () => (
  <section id="progress" className="py-24" style={{ background: '#1b110b' }}>
    <div className="max-w-container mx-auto px-6">
      <div className="mb-12">
        <p className="section-label" style={{ color: '#ffb787' }}>Your Journey</p>
        <h2 className="section-heading">Track your progress</h2>
        <p className="section-subtext">Every step counts. See how far you've come and what's next.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly overview */}
        <Card className="p-8 flex flex-col gap-8">
          <h3 className="font-display font-semibold text-xl text-on-surface">Monthly Overview</h3>
          <div className="flex flex-wrap justify-around gap-6">
            <ProgressRing value={73} color="primary" size={130} label="Calorie Goal" sublabel="22 / 30 days" />
            <ProgressRing value={85} color="secondary" size={130} label="Protein Goal" sublabel="25 / 30 days" />
            <ProgressRing value={60} color="primary" size={130} label="Water Goal" sublabel="18 / 30 days" />
          </div>

          {/* Health score */}
          <div className="rounded-app-lg p-4 flex items-center gap-4" style={{ background: 'rgba(77,224,130,0.08)', border: '1px solid rgba(77,224,130,0.2)' }}>
            <div className="w-12 h-12 rounded-app-md flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'rgba(77,224,130,0.15)' }}>💚</div>
            <div>
              <p className="text-xs text-on-surface-variant font-body">Health Score</p>
              <div className="flex items-baseline gap-2">
                <p className="font-display font-bold text-3xl" style={{ color: '#4de082' }}>84</p>
                <p className="text-sm text-on-surface-variant font-body">/ 100</p>
                <p className="text-xs font-semibold font-body" style={{ color: '#4de082' }}>↑ +6 this month</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          {/* Milestones */}
          <Card className="p-6 flex flex-col gap-4">
            <h3 className="font-display font-semibold text-lg text-on-surface">Milestones</h3>
            <ol className="flex flex-col gap-3 list-none p-0 m-0">
              {MILESTONES.map((m, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                    style={m.done
                      ? { background: 'rgba(77,224,130,0.15)', color: '#4de082' }
                      : { background: '#3e322b', color: '#ddc1b1' }}
                  >
                    {m.done ? '✓' : i + 1}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-semibold font-body ${m.done ? 'text-on-surface' : 'text-on-surface-variant'}`}>{m.label}</p>
                    <p className="text-xs text-on-surface-variant font-body">{m.desc}</p>
                  </div>
                  {!m.done && (
                    <span className="text-xs font-semibold font-body px-2 py-0.5 rounded-app-full" style={{ background: 'rgba(255,140,50,0.12)', color: '#ffb787' }}>Next</span>
                  )}
                </li>
              ))}
            </ol>
          </Card>

          {/* Weight trend SVG */}
          <Card className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-lg text-on-surface">Weight Trend</h3>
              <span className="text-xs font-semibold font-body" style={{ color: '#4de082' }}>↓ −2.4 kg</span>
            </div>
            <svg viewBox="0 0 300 80" className="w-full" preserveAspectRatio="none" style={{ height: '80px' }}>
              <defs>
                <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4de082" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4de082" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,60 C50,52 100,44 150,36 C200,28 250,20 300,16 L300,80 L0,80 Z" fill="url(#wGrad)" />
              <path d="M0,60 C50,52 100,44 150,36 C200,28 250,20 300,16" fill="none" stroke="#4de082" strokeWidth="2" strokeLinecap="round" />
              {[[0,60],[75,48],[150,36],[225,24],[300,16]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r="3.5" fill="#4de082" />
              ))}
            </svg>
            <div className="flex justify-between text-xs text-on-surface-variant font-body">
              <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

export default ProgressSection;
