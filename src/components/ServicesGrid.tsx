import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { 
  Smile, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Activity, 
  Users, 
  AlertTriangle, 
  Heart,
  Clock, 
  DollarSign, 
  CalendarRange, 
  X,
  Stethoscope
} from 'lucide-react';

interface ServicesGridProps {
  onServiceSelectToBook: (serviceTitle: string) => void;
}

export default function ServicesGrid({ onServiceSelectToBook }: ServicesGridProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Helper to render correct icon based on registered Service identifier
  const getServiceIcon = (iconName: string, className = "w-10 h-10") => {
    switch(iconName) {
      case 'Smile': return <Smile className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'ShieldAlert': return <ShieldCheck className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Users': return <Users className={className} />;
      case 'AlertTriangle': return <AlertTriangle className={className} />;
      case 'Heart': return <Heart className={className} />;
      default: return <Stethoscope className={className} />;
    }
  };

  // Divide services into primary features (the first three glass cards) and secondary circular items
  const mainFeatures = SERVICES.slice(0, 3);
  const completeServices = SERVICES.slice(3);

  return (
    <section id="services-section" className="relative py-20 bg-white">
      {/* Visual Ambient Blur */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand/5 rounded-full blur-[100px] pointer-events-none select-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">

        {/* ================= SECTION 1: PRIMARY GLASS CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 -mt-16 relative z-30">
          {mainFeatures.map((svc) => (
            <div 
              key={svc.id}
              className="glass-effect rounded-2xl p-8 text-center transition-transform hover:-translate-y-2 duration-300 shadow-xl bg-white/60 flex flex-col justify-between border-t border-l border-white/70"
            >
              <div>
                <span className="mx-auto h-16 w-16 mb-6 text-[#F2A668] bg-[#F2A668]/10 rounded-full flex items-center justify-center">
                  {getServiceIcon(svc.iconName, "w-8 h-8")}
                </span>
                <h3 className="text-2xl font-serif text-gray-900 mb-3 font-semibold">{svc.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {svc.shortDesc}
                </p>
              </div>
              <button 
                id={`btn-explore-${svc.id}`}
                onClick={() => setSelectedService(svc)}
                className="text-xs font-bold text-gray-500 hover:text-[#F2A668] uppercase tracking-widest flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer w-full py-1.5 border border-transparent rounded-lg hover:border-brand/20 transition-all"
              >
                <span>Discover Option</span> <span aria-hidden="true">→</span>
              </button>
            </div>
          ))}
        </div>

        {/* ================= SECTION 2: THE SERVICES LIST GRID ================= */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F2A668] bg-[#F2A668]/15 px-3 py-1 rounded-full inline-block mb-3">
            Full Treatment Matrix
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
            Complete Dental Care Services
          </h2>
          <p className="mt-4 text-sm text-gray-500 max-w-xl mx-auto">
            From pediatric maintenance programs to complex prosthodontic smile reconstructions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {completeServices.map((svc) => (
            <button
              id={`circular-svc-${svc.id}`}
              key={svc.id}
              onClick={() => setSelectedService(svc)}
              className="flex flex-col items-center text-center group focus:outline-none cursor-pointer hover:scale-105 transition-all p-3 rounded-2xl hover:bg-[#F2A668]/5"
            >
              <div className="w-20 h-20 rounded-full border-2 border-[#F2A668]/30 flex items-center justify-center mb-4 text-[#F2A668] group-hover:bg-[#F2A668]/15 group-hover:border-[#F2A668] transition-colors bg-white">
                {getServiceIcon(svc.iconName, "w-9 h-9")}
              </div>
              <h4 className="font-serif font-semibold text-gray-950 mb-1.5 leading-snug text-sm group-hover:text-[#E08A44] transition-colors h-[40px] flex items-center justify-center">
                {svc.title}
              </h4>
              <span className="text-xs text-gray-400 group-hover:text-[#F2A668] font-bold flex items-center gap-1 mt-1">
                Learn More <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </button>
          ))}
        </div>

      </div>

      {/* ================= SERVICE DETAILED MODAL ================= */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all">
            
            {/* Header branding background color */}
            <div className="bg-[#1b2c35] text-white p-6 relative">
              <button 
                id="modal-btn-close-svc"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-full transition-colors focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-4">
                <span className="p-3 bg-[#F2A668] text-white rounded-2xl">
                  {getServiceIcon(selectedService.iconName, "w-7 h-7")}
                </span>
                <div>
                  <span className="text-[10px] font-bold text-brand uppercase tracking-wider block mb-0.5">Clinical Speciality</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">{selectedService.title}</h3>
                </div>
              </div>
            </div>

            {/* Modal Body Info details */}
            <div className="p-6">
              
              {/* Description */}
              <div className="mb-6">
                <h5 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">Procedure Description</h5>
                <p className="text-sm text-gray-600 leading-relaxed font-sans bg-gray-50 p-4 rounded-xl">
                  {selectedService.longDesc}
                </p>
              </div>

              {/* Treatment Parameters */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#F2A668]/10 p-3.5 rounded-xl border border-[#F2A668]/20">
                  <div className="flex items-center gap-1 text-xs text-[#E08A44] font-bold mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Avg. Duration</span>
                  </div>
                  <p className="text-sm text-gray-800 font-bold">{selectedService.duration}</p>
                </div>

                <div className="bg-emerald-500/10 p-3.5 rounded-xl border border-emerald-500/20">
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold mb-1">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Estimate Investment</span>
                  </div>
                  <p className="text-sm text-gray-800 font-bold">{selectedService.estimatedCost}</p>
                </div>
              </div>

              {/* Dynamic trigger call */}
              <div className="flex gap-3">
                <button
                  id="modal-btn-cancel"
                  onClick={() => setSelectedService(null)}
                  className="flex-1 border border-gray-200 hover:border-gray-300 text-gray-500 font-semibold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all focus:outline-none cursor-pointer"
                >
                  Close parameters
                </button>
                <button
                  id="modal-btn-proceed-book"
                  onClick={() => {
                    onServiceSelectToBook(selectedService.title);
                    setSelectedService(null);
                  }}
                  className="flex-1 bg-[#F2A668] hover:bg-[#E08A44] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md focus:outline-none cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <CalendarRange className="w-4 h-4" />
                  Request Booking
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
