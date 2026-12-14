// frontend/src/components/RaffleClosedNotice.tsx
import React from 'react';
import { Logo } from './Logo';
import { LockIcon } from './icons/Icons';

export const RAFFLE_CLOSED_MESSAGE = 'THE E-RAFFLE IS NOW CLOSED. THANK YOU FOR PARTICIPATING!';

export const RaffleClosedNotice: React.FC = () => {
  return (
    <main className="relative z-10 min-h-screen w-full flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-3xl bg-white/92 backdrop-blur-xl border-2 border-[#C81D25]/25 shadow-2xl p-6 sm:p-10 text-center animate-appear">
        <div className="flex items-center justify-center gap-3 mb-5">
          <Logo size={56} className="shadow-sm rounded-full" />
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#C81D25] bg-[#C81D25]/10 border border-[#C81D25]/20 px-3.5 py-1 rounded-full mb-4">
          <LockIcon size={13} />
          <span>Hello Kalakbay! &bull; MOPCY DYD 2026</span>
        </span>

        <h1 className="text-2xl sm:text-3xl font-heading font-black gradient-text leading-tight py-1 mb-2">
          THE E-RAFFLE IS NOW CLOSED.
        </h1>

        <p className="text-base sm:text-lg font-heading font-bold text-[#C81D25] tracking-wide mb-4">
          THANK YOU FOR PARTICIPATING!
        </p>

        <div className="border-t border-slate-200/80 pt-4 mt-4 space-y-2">
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Take Courage, Youth in Christ: 40 Years in Mission
          </p>
          <p className="text-xs italic text-slate-500">
            &ldquo;But take courage! I have overcome the world.&rdquo; &mdash; John 16:33
          </p>
          <p className="pt-2 text-[11px] font-extrabold tracking-widest uppercase text-royal-blue">
            Hukbong Kalakbay, MOPCY! Sir Yes Sir! AHU AHU!
          </p>
        </div>
      </div>
    </main>
  );
};
