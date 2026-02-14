
import React from 'react';
import PhoneFrame from './PhoneFrame';
import Poll from './Poll';
import DownloadCTA from './DownloadCTA';

const Hero: React.FC = () => {
  return (
    <section className="container mx-auto px-6 max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 min-h-[80vh]">
      {/* Left Side: Visual Proof */}
      <div className="w-full lg:w-1/2 flex justify-center items-center order-2 lg:order-1">
        <PhoneFrame />
      </div>

      {/* Right Side: The Hook */}
      <div className="w-full lg:w-1/2 flex flex-col space-y-8 order-1 lg:order-2 text-center lg:text-left">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#002d1f] leading-tight">
            অন্যায় যেখানে, <br />
            <span className="text-[#C04000]">আইনি প্রমাণ</span> সেখানে।
          </h1>
          {/* developer credit moved next to download CTA */}
        </div>

        <div id="poll" className="bg-white/50 p-6 rounded-2xl border border-[#004d35]/10 shadow-sm">
          <Poll />
        </div>

        <div className="flex flex-col items-center lg:items-start space-y-4">
          <div className="flex items-center gap-4">
            <DownloadCTA />
            <a href="https://kallol.me" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
              <img src="/circle.png" alt="কামরুল হাসান" className="w-8 h-8 rounded-full object-cover" />
              <div className="flex flex-col leading-tight">
                <span className="text-xs text-slate-500">developed by</span>
                <span className="text-sm font-semibold hover:underline text-[#004d35]">কামরুল হাসান</span>
              </div>
            </a>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            নিরাপদ এনক্রিপশন যুক্ত • কোনো লগইন প্রয়োজন নেই
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
