import React from 'react';
import { ArrowRight } from 'lucide-react';

export const LaserFlow: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col md:flex-row items-center justify-center relative w-full h-full min-h-[60px] px-0">
      
      {/* Gradient Beam Arrow */}
      <div className="relative w-full flex items-center">
          {/* Main Beam - Gradient to create blend effect at intersection */}
          <div className="w-full h-12 md:h-16 bg-gradient-to-r from-transparent via-brand via-20% to-brand relative rounded-r-3xl shadow-[0_0_20px_rgba(2,91,95,0.3)]">
             {/* Inner bright core for "energy" feel - matching gradient */}
             <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[4px] bg-gradient-to-r from-transparent via-white/20 to-white/20 blur-[1px]"></div>
          </div>
          
          {/* Arrow Head - Solid */}
          <ArrowRight className="w-16 h-16 md:w-20 md:h-20 text-brand -ml-4 md:-ml-7 filter drop-shadow-[0_0_10px_rgba(2,91,95,0.5)]" strokeWidth={4} />
      </div>

    </div>
  );
};