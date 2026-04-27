import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import DashboardSection from './sections/DashboardSection';
import MealsSection from './sections/MealsSection';
import ProgressSection from './sections/ProgressSection';
import ExploreSection from './sections/ExploreSection';

function App() {
  return (
    <div className="bg-surface min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <DashboardSection />
        <MealsSection />
        <ProgressSection />
        <ExploreSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
