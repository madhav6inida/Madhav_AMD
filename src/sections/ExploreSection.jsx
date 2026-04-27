import React from 'react';

const FEATURES = [
  { icon: '🤖', title: 'AI Meal Suggestions', desc: 'Our AI learns your preferences and goals to recommend the perfect meals every day.' },
  { icon: '📊', title: 'Real-time Analytics', desc: 'Track calories, macros, vitamins, and minerals with beautiful, intuitive charts.' },
  { icon: '⚡', title: 'Instant Logging', desc: 'Snap a photo or speak a meal — our AI auto-fills every nutritional detail in seconds.' },
  { icon: '🎯', title: 'Smart Goal Setting', desc: 'Set weight loss, muscle gain, or maintenance goals and get a personalized daily plan.' },
  { icon: '🔔', title: 'Gentle Reminders', desc: 'Timely nudges for hydration, meal times, and movement — never miss a beat.' },
  { icon: '🤝', title: 'Community Challenges', desc: 'Compete with friends on step counts and nutrition goals to stay motivated together.' },
];

const ExploreSection = () => (
  <section id="explore" className="py-24" style={{ background: '#241913' }}>
    <div className="max-w-container mx-auto px-6">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="section-label" style={{ color: '#ffb787' }}>Everything You Need</p>
        <h2 className="section-heading">Built for your best self</h2>
        <p className="text-on-surface-variant text-lg font-body mt-4 max-w-lg mx-auto">
          Powerful features wrapped in a beautiful, easy-to-use interface — so you focus on health, not the app.
        </p>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-app-lg p-6 flex flex-col gap-4 border hover:-translate-y-1 transition-all duration-200 cursor-default"
            style={{ background: '#281d17', borderColor: '#564337', boxShadow: '0 4px 24px rgba(0,0,0,0.35)' }}
          >
            <div className="w-12 h-12 rounded-app-md flex items-center justify-center text-2xl" style={{ background: 'rgba(255,140,50,0.1)' }}>
              {f.icon}
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-on-surface mb-1.5">{f.title}</h3>
              <p className="text-sm text-on-surface-variant font-body leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA banner */}
      <div
        className="rounded-app-xl p-10 text-center relative overflow-hidden border"
        style={{ background: 'linear-gradient(135deg,rgba(255,140,50,0.12) 0%,rgba(77,224,130,0.07) 100%)', borderColor: 'rgba(255,140,50,0.2)' }}
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle,#ff8c32,transparent)', filter: 'blur(40px)' }} />
        <p className="section-label relative z-10" style={{ color: '#ffb787' }}>Start Today</p>
        <h2 className="font-display font-bold text-3xl text-on-surface tracking-tight mb-4 relative z-10">
          Ready to transform your nutrition?
        </h2>
        <p className="text-on-surface-variant font-body mb-8 max-w-md mx-auto relative z-10">
          Join 12,400+ users already living healthier with Fud2Fit. It's free to start.
        </p>
        <div className="flex flex-wrap justify-center gap-4 relative z-10">
          <button className="btn-primary text-lg px-8 py-4">Get Started — It's Free</button>
          <button className="btn-secondary text-lg px-8 py-4">View Demo</button>
        </div>
      </div>
    </div>
  </section>
);

export default ExploreSection;
