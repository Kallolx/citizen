
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main className="pt-24 pb-12">
        <Hero />
      </main>
      
      {/* Decorative shapes for background depth */}
      <div className="fixed top-[-10%] right-[-5%] w-[40%] h-[40%] bg-emerald-900/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-amber-900/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </div>
  );
};

export default App;
