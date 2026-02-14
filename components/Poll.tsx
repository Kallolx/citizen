
import React, { useState } from 'react';

const Poll: React.FC = () => {
  const [voted, setVoted] = useState(false);
  const [animate, setAnimate] = useState(false);

  const handleVote = () => {
    setVoted(true);
    // Delay animation trigger for visual effect
    setTimeout(() => setAnimate(true), 50);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-[#004d35]">
        আপনি কি মনে করেন আমাদের দেশে এমন একটি অ্যাপ প্রয়োজন?
      </h3>
      
      {!voted ? (
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
          <button
            onClick={handleVote}
            className="px-6 py-2 rounded-full border-2 border-[#004d35] text-[#004d35] font-bold hover:bg-[#004d35] hover:text-white transition-all transform hover:scale-105 active:scale-95"
          >
            হ্যাঁ, খুব প্রয়োজন
          </button>
          <button
            onClick={handleVote}
            className="px-6 py-2 rounded-full border-2 border-slate-300 text-slate-500 font-bold hover:border-slate-400 transition-all transform hover:scale-105 active:scale-95"
          >
            না, প্রয়োজন নেই
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-700">
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-[#004d35]">হ্যাঁ, খুব প্রয়োজন</span>
              <span className="text-xl font-bold text-[#004d35]">৯৪%</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#004d35] to-[#006a4e] transition-all duration-1000 ease-out"
                style={{ width: animate ? '94%' : '0%' }}
              ></div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-slate-500">না, প্রয়োজন নেই</span>
              <span className="text-xl font-bold text-slate-500">৬%</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-slate-300 transition-all duration-1000 ease-out"
                style={{ width: animate ? '6%' : '0%' }}
              ></div>
            </div>
          </div>
          
          <p className="text-center lg:text-left text-[#C04000] font-bold italic">
            আপনার মতামতের জন্য ধন্যবাদ!
          </p>
        </div>
      )}
    </div>
  );
};

export default Poll;
