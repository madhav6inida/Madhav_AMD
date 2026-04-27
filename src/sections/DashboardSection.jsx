import React from 'react';
import StatCard from '../components/StatCard';
import ProgressRing from '../components/ProgressRing';
import Card from '../components/Card';

const BARS = [
  { day: 'Mon', pct: 78 },
  { day: 'Tue', pct: 92 },
  { day: 'Wed', pct: 65 },
  { day: 'Thu', pct: 88 },
  { day: 'Fri', pct: 55 },
  { day: 'Sat', pct: 100 },
  { day: 'Sun', pct: 73, active: true },
];

const DashboardSection = () => (
  <section id="dashboard" className="py-24" style={{ background: '#1b110b' }}>
    <div className="max-w-container mx-auto px-6">
      {/* Header */}
      <div className="mb-12">
        <p className="section-label" style={{ color: '#ffb787' }}>Your Dashboard</p>
        <h2 className="section-heading">Today at a glance</h2>
        <p className="section-subtext">Every calorie tracked, every macro met. Here's how you're doing.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="🔥" value="1,760" unit="kcal" label="Calories consumed" trend="+8%" accent="primary" />
        <StatCard icon="🥩" value="142" unit="g" label="Protein intake" trend="+12%" accent="primary" />
        <StatCard icon="💧" value="2.4" unit="L" label="Water intake" trend="+5%" accent="secondary" />
        <StatCard icon="👣" value="8,240" unit="steps" label="Steps today" trend="-3%" accent="secondary" />
      </div>

      {/* Macro rings + timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Macro rings */}
        <Card className="p-6 flex flex-col gap-6">
          <h3 className="font-display font-semibold text-lg text-on-surface">Macronutrients</h3>
          <div className="flex flex-wrap justify-around gap-6">
            <ProgressRing value={71} color="primary" size={110} label="Protein" sublabel="142 / 200g" />
            <ProgressRing value={63} color="secondary" size={110} label="Carbs" sublabel="190 / 300g" />
            <ProgressRing value={86} color="primary" size={110} label="Fats" sublabel="52 / 60g" />
          </div>
        </Card>

        {/* Calorie timeline */}
        <Card className="col-span-1 lg:col-span-2 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-lg text-on-surface">Calorie Timeline</h3>
            <span className="text-xs text-on-surface-variant font-body">Last 7 days</span>
          </div>

          <div className="flex items-end gap-2" style={{ height: '128px' }}>
            {BARS.map(({ day, pct, active }) => (
              <div key={day} className="flex flex-col items-center gap-1.5 flex-1">
                <div className="w-full rounded-t-app-sm relative overflow-hidden" style={{ height: `${pct}%` }}>
                  <div
                    className="absolute inset-0"
                    style={{
                      background: active
                        ? 'linear-gradient(180deg,#ffb787 0%,#ff8c32 100%)'
                        : 'rgba(245,239,230,0.08)',
                      borderRadius: '4px 4px 0 0',
                      boxShadow: active ? '0 0 12px rgba(255,140,50,0.4)' : 'none',
                    }}
                  />
                </div>
                <span className="text-xs text-on-surface-variant font-body">{day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: '#564337' }}>
            <div>
              <p className="text-xs text-on-surface-variant font-body">Weekly average</p>
              <p className="font-display font-bold text-xl text-on-surface">
                2,189 <span className="text-sm font-body font-normal text-on-surface-variant">kcal/day</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-on-surface-variant font-body">Daily goal</p>
              <p className="font-display font-bold text-xl" style={{ color: '#ffb787' }}>
                2,400 <span className="text-sm font-body font-normal text-on-surface-variant">kcal</span>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

export default DashboardSection;
