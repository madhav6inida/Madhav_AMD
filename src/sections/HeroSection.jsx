import React from 'react';

const HeroSection = () => {
  return (
    <header
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ background: '#1b110b' }}
    >
      {/* Amber glow orb */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #ff8c32 0%, transparent 70%)', filter: 'blur(80px)', transform: 'translate(20%, -20%)' }}
      />
      {/* Green glow orb */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #4de082 0%, transparent 70%)', filter: 'blur(100px)', transform: 'translate(-20%, 20%)' }}
      />

      <div className="max-w-container mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24 relative z-10">
        {/* Left */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="chip-primary">✦ New</span>
            <span className="text-sm text-on-surface-variant font-body">AI-powered nutrition tracking</span>
          </div>

          <h1 className="font-display font-bold leading-tight tracking-tight" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: '#f3dfd4' }}>
            Fuel your body.{' '}
            <span style={{ background: 'linear-gradient(135deg, #ffb787 0%, #ff8c32 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Own your health.
            </span>
          </h1>

          <p className="text-on-surface-variant text-lg font-body leading-relaxed max-w-md">
            Fud2Fit transforms the way you track nutrition — giving you real-time insights,
            intelligent meal suggestions, and progress that feels effortless.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="btn-primary text-lg px-8 py-4">Start for Free →</button>
            <button className="btn-secondary text-lg px-8 py-4">See How It Works</button>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-5 pt-2">
            <div className="flex -space-x-2">
              {['🧑', '👩', '🧔', '👩‍🦰'].map((e, i) => (
                <div key={i} className="w-9 h-9 rounded-full flex items-center justify-center text-base border-2"
                  style={{ background: '#332821', borderColor: '#1b110b' }}>
                  {e}
                </div>
              ))}
            </div>
            <div>
              <p className="text-on-surface text-sm font-semibold font-body">12,400+ users</p>
              <p className="text-on-surface-variant text-xs font-body">already tracking smarter</p>
            </div>
          </div>
        </div>

        {/* Right: dashboard preview */}
        <div className="relative flex justify-center lg:justify-end">
          <div
            className="w-full max-w-sm rounded-app-xl p-6 flex flex-col gap-5 border"
            style={{ background: 'rgba(40,29,23,0.88)', backdropFilter: 'blur(16px)', borderColor: 'rgba(245,239,230,0.08)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-on-surface-variant font-body uppercase tracking-widest">Today's Goal</p>
                <p className="font-display font-bold text-2xl mt-0.5" style={{ color: '#ffb787' }}>2,400 kcal</p>
              </div>
              <div className="w-10 h-10 rounded-app-md flex items-center justify-center text-2xl" style={{ background: 'rgba(255,140,50,0.12)' }}>🔥</div>
            </div>

            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs text-on-surface-variant font-body mb-2">
                <span>Consumed</span><span>1,760 / 2,400 kcal</span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: '#3e322b' }}>
                <div className="h-full rounded-full" style={{ width: '73%', background: 'linear-gradient(90deg,#ff8c32,#ffb787)', boxShadow: '0 0 10px rgba(255,140,50,0.5)' }} />
              </div>
              <p className="text-xs text-on-surface-variant font-body mt-1.5">640 kcal remaining</p>
            </div>

            {/* Macro pills */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Protein', val: '142g', pct: 71, color: '#ff8c32' },
                { label: 'Carbs', val: '190g', pct: 63, color: '#4de082' },
                { label: 'Fats', val: '52g', pct: 86, color: '#cbc6bd' },
              ].map(({ label, val, pct, color }) => (
                <div key={label} className="rounded-app-md p-3 flex flex-col gap-1.5" style={{ background: '#332821' }}>
                  <p className="text-xs text-on-surface-variant font-body">{label}</p>
                  <p className="font-display font-bold text-sm text-on-surface">{val}</p>
                  <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: '#3e322b' }}>
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Meal chips */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Breakfast ✓', done: true },
                { label: 'Lunch ✓', done: true },
                { label: 'Snack ✓', done: true },
                { label: 'Dinner…', done: false },
              ].map(({ label, done }) => (
                <span key={label} className="text-xs px-2.5 py-1 rounded-app-full font-body font-medium"
                  style={done ? { background: 'rgba(77,224,130,0.12)', color: '#4de082' } : { background: '#3e322b', color: '#ddc1b1' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Floating streak badge */}
          <div
            className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-app-lg flex items-center gap-2.5 border"
            style={{ background: 'rgba(40,29,23,0.95)', backdropFilter: 'blur(12px)', borderColor: 'rgba(245,239,230,0.08)' }}
          >
            <span className="text-xl">🏅</span>
            <div>
              <p className="font-semibold font-display text-on-surface text-sm">7-day streak!</p>
              <p className="text-xs text-on-surface-variant font-body">Keep it up</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
