import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { PublicFooter } from '../../components/layout/PublicFooter';
import { Home, ArrowRight, Compass } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen nexa-app-bg font-sans flex flex-col transition-colors duration-200">
      <PublicNavbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 sm:py-32">
        <div className="space-y-5 max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-[#171715] border border-[#292925] flex items-center justify-center text-[#D6FF3F] mx-auto shadow-xl">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-[#D6FF3F] uppercase tracking-wider">
              Error 404
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F2F0EA]">
              Route Not Found
            </h1>
            <p className="text-xs sm:text-sm text-[#A7A59D] leading-relaxed">
              The requested page does not exist or may have moved. Use the navigation below to find your way back.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-[#D6FF3F] hover:bg-[#A9CC25] text-[#0B0B0A] font-semibold text-xs transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/chat"
              className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-[#171715] hover:bg-[#1D1D1A] text-[#F2F0EA] border border-[#292925] font-medium text-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Open Chat Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
