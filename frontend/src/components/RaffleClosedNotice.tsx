// frontend/src/components/RaffleClosedNotice.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { LockIcon } from './icons/Icons';

export const RAFFLE_CLOSED_MESSAGE = 'THE E-RAFFLE IS NOW CLOSED. THANK YOU FOR PARTICIPATING!';

export const RaffleClosedNotice: React.FC = () => {
  return (
    <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-14 max-w-xl animate-appear">
      <div className="card text-center border-2 border-[#C81D25]/25 bg-white/95 shadow-xl p-6 sm:p-8">
        <div className="w-16 h-16 rounded-full bg-[#C81D25]/10 text-[#C81D25] flex items-center justify-center mx-auto mb-5 border border-[#C81D25]/25">
          <LockIcon size={28} />
        </div>

        <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#C81D25] bg-[#C81D25]/10 px-3 py-1 rounded-full mb-3">
          Diocesan Youth Day 2026
        </span>

        <h1 className="text-xl sm:text-2xl font-heading font-black text-midnight-navy leading-snug mb-3">
          {RAFFLE_CLOSED_MESSAGE}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
          Online ticket registration and payment submissions have ended. Existing participants can still check ticket status or visit the live draw stage below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
          <Link to="/verify" className="btn-primary w-full sm:w-auto text-center">
            Check My Tickets
          </Link>
          <Link to="/live" className="btn-secondary w-full sm:w-auto text-center">
            View Live Draw
          </Link>
          <Link to="/" className="text-xs font-bold text-royal-blue hover:underline px-3 py-2">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};
