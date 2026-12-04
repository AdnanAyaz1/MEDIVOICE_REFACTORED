'use client';

import { Building2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const handleContactSales = () => {
  toast('Enterprise inquiry submitted. Our healthcare solutions team will reach out!', {
    icon: '🏥',
  });
};
export function EnterpriseContactBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-5 sm:p-8 text-white shadow-md">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300 border border-teal-500/30">
            <Building2 className="w-3.5 h-3.5" />
            Hospital Networks & Multi-Location Clinics
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            Need custom telephony or dedicated EHR integrations?
          </h2>
          <p className="text-xs md:text-sm text-slate-300">
            We provide volume discounts, custom PBX SIP trunking, on-premise FHIR connectors, and
            tailored SLAs for enterprise healthcare organizations.
          </p>
        </div>

        <button
          type="button"
          onClick={handleContactSales}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 hover:shadow active:scale-[0.98] shrink-0"
        >
          <span>Contact Healthcare Sales</span>
          <ArrowRight className="w-4 h-4 text-slate-600" />
        </button>
      </div>

      {/* Decorative background glow */}
      <div className="absolute right-0 top-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-[#0d9488]/20 blur-3xl" />
    </div>
  );
}
