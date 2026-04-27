import React, { useState } from 'react';
import Card from '../components/Card';
import Chip from '../components/Chip';

const CATEGORIES = ['All', 'Vegan', 'High Protein', 'Low Carb', 'Keto', 'Quick'];

const MEALS = [
  { emoji: '🥗', name: 'Green Power Bowl', desc: 'Quinoa, avocado, spinach, edamame & lemon tahini dressing', kcal: 480, protein: 22, tags: ['Vegan', 'High Protein'], time: '15 min', rating: 4.8 },
  { emoji: '🍗', name: 'Grilled Chicken Wrap', desc: 'Herb-marinated chicken, romaine, tomato in whole-wheat tortilla', kcal: 560, protein: 48, tags: ['High Protein', 'Low Carb'], time: '20 min', rating: 4.9 },
  { emoji: '🥑', name: 'Keto Avo Toast', desc: 'Cloud bread, smashed avocado, poached egg, chili flakes', kcal: 390, protein: 18, tags: ['Keto', 'Quick'], time: '10 min', rating: 4.7 },
  { emoji: '🍳', name: 'Egg White Omelette', desc: 'Four egg whites, bell pepper, mushroom, low-fat feta', kcal: 280, protein: 30, tags: ['High Protein', 'Quick'], time: '8 min', rating: 4.6 },
  { emoji: '🌾', name: 'Overnight Oats', desc: 'Rolled oats, almond milk, chia seeds, fresh berries & honey', kcal: 350, protein: 14, tags: ['Vegan', 'Quick'], time: '5 min', rating: 4.5 },
  { emoji: '🐟', name: 'Salmon Grain Bowl', desc: 'Teriyaki salmon, brown rice, edamame, cucumber, sesame', kcal: 620, protein: 42, tags: ['High Protein', 'Low Carb'], time: '25 min', rating: 4.9 },
];

const MealCard = ({ meal }) => (
  <Card className="p-5 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200 cursor-pointer group">
    <div className="flex items-start gap-3">
      <div
        className="w-14 h-14 rounded-app-lg flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
        style={{ background: '#332821' }}
      >
        {meal.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-semibold text-base text-on-surface truncate">{meal.name}</h3>
        <p className="text-xs text-on-surface-variant font-body mt-0.5 line-clamp-2">{meal.desc}</p>
      </div>
    </div>

    <div className="flex flex-wrap gap-1.5">
      {meal.tags.map((tag) => (
        <Chip
          key={tag}
          label={tag}
          color={tag === 'Vegan' ? 'secondary' : tag === 'High Protein' ? 'primary' : 'neutral'}
        />
      ))}
    </div>

    <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: '#564337' }}>
      <div className="flex items-center gap-4">
        <div>
          <p className="text-xs text-on-surface-variant font-body">Calories</p>
          <p className="font-display font-bold text-sm" style={{ color: '#ffb787' }}>{meal.kcal} kcal</p>
        </div>
        <div>
          <p className="text-xs text-on-surface-variant font-body">Protein</p>
          <p className="font-display font-bold text-sm" style={{ color: '#4de082' }}>{meal.protein}g</p>
        </div>
        <div>
          <p className="text-xs text-on-surface-variant font-body">Time</p>
          <p className="font-semibold text-sm text-on-surface font-body">{meal.time}</p>
        </div>
      </div>
      <span className="text-xs text-on-surface-variant font-body">
        <span style={{ color: '#ffb787' }}>★</span> {meal.rating}
      </span>
    </div>
  </Card>
);

const MealsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? MEALS : MEALS.filter((m) => m.tags.includes(activeCategory));

  return (
    <section id="meals" className="py-24" style={{ background: '#241913' }}>
      <div className="max-w-container mx-auto px-6">
        <div className="mb-10">
          <p className="section-label" style={{ color: '#4de082' }}>Smart Suggestions</p>
          <h2 className="section-heading">Meals made for you</h2>
          <p className="section-subtext">Discover nutritionist-approved meals that fit your goals, taste, and schedule.</p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 text-sm font-semibold font-body rounded-app-full border transition-all duration-150 cursor-pointer"
              style={
                activeCategory === cat
                  ? { background: '#ff8c32', color: '#512400', borderColor: 'transparent' }
                  : { background: 'transparent', color: '#ddc1b1', borderColor: '#564337' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Meal grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((meal) => <MealCard key={meal.name} meal={meal} />)}
        </div>

        <div className="flex justify-center mt-10">
          <button className="btn-secondary text-base px-6 py-3">Explore All Meals</button>
        </div>
      </div>
    </section>
  );
};

export default MealsSection;
