
import React, { useState, useEffect } from 'react';

const screens = [
  '/1.jpg',
  '/2.jpg',
  '/3.jpg',
  '/4.jpg',
  '/5.jpg',
  '/6.jpg',
  '/7.jpg',
  '/8.jpg'
];

const PhoneFrame: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-[300px] h-[600px] bg-[#1a1a1a] rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-800 outline outline-2 outline-slate-700">
       
      {/* Screen Container */}
      <div className="relative w-full h-full bg-slate-900 rounded-[2.2rem] overflow-hidden">
        {screens.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`App Screen ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-top -translate-y-1 transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        
        {/* Subtle Screen Overlay (Glassy reflection) */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 to-transparent"></div>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-20"></div>
      
      {/* Exterior Buttons */}
      <div className="absolute -left-2 top-24 w-1 h-12 bg-slate-700 rounded-l-md"></div>
      <div className="absolute -left-2 top-40 w-1 h-12 bg-slate-700 rounded-l-md"></div>
      <div className="absolute -right-2 top-32 w-1 h-16 bg-slate-700 rounded-r-md"></div>
    </div>
  );
};

export default PhoneFrame;
