
import React from 'react';

const APK_URL = 'https://github.com/Kallolx/citizen/releases/download/prototype-v1/prototype-citizen.apk';

const DownloadCTA: React.FC = () => {
  return (
    <a href={APK_URL} className="group relative w-full sm:w-auto">
      <div className="absolute -inset-1 bg-gradient-to-r from-[#DAA520] via-[#C04000] to-[#B8860B] rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative flex flex-col items-center px-10 py-4 bg-gradient-to-r from-[#C04000] to-[#8B0000] rounded-full text-white shadow-xl transition-transform active:scale-95">
        <span className="text-xl font-bold tracking-wide">প্রোটোটাইপ ডাউনলোড করুন</span>
        <span className="text-[10px] opacity-80 uppercase tracking-widest mt-1">Android APK (Ver 1.0 - 114 MB)</span>
      </div>
    </a>
  );
};

export default DownloadCTA;
