
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl glass rounded-full px-8 py-4 flex justify-between items-center z-50 shadow-sm border border-white/50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#004d35] rounded-lg flex items-center justify-center text-white font-bold">ন</div>
        <span className="text-2xl font-bold text-[#004d35] tracking-tight">নাগরিক সংযোগ</span>
      </div>
      <div className="hidden sm:block">
        <a 
          href="#poll" 
          className="text-[#004d35] font-medium hover:text-[#C04000] transition-colors border-b-2 border-transparent hover:border-[#C04000] pb-1"
        >
          মতামত
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
