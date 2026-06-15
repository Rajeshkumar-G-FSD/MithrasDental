import React, { useState } from 'react';
import { ZoomIn, ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Minimize2, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FACILITIES = [
  {
    id: 0,
    title: 'Precision CAD/CAM Dental Lab',
    desc: 'Equipped with computerized mills, high-fidelity 3D printers, and custom zirconia sinter ovens for immediate full dental crown fabrication.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA89PMkJ9Snek6mpRZgicFj_OyCOYgdd0zBlkkAuQc_5RjGduteScaPwjAxWSevMtHnbjKlEVT4rxPvfbXD6euhftihY4GO7QKk_lGTI7vdlYWG_KtfaZ86sMgO9ary3Y9XSd1Xuz6DUpbbG1a9_Fij2UemXN8SbI9BO1H2CV6kMRiAbo_Sggwe8M6HRIAyGPsDmG272vgZ1ClNOvDAOD17QpSWhjeeJWLu1STth6FGQZ3Qca4oE5kn5d5z4Tvo2xcJZTfWT1Cf6iE5',
    specifications: ['Sirona MC XL milling Unit', 'Zirconia sintering ovens', '3D scanner integration']
  },
  {
    id: 1,
    title: 'High-Definition Diagnostic Hub',
    desc: 'Complete digital panoramic scans, ultra-low-radiation cone beam CT (CBCT), and interactive treatment planning modules for multi-angle diagnostic mapping.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMSO6r8tMyDjXcIfdiWjwPqYfNPRljSloa5i0LpA4_izRo4LIza2WxuntD2Y8xHbL3eZbEhPSEFlganbCTZZUM21KVNI5ozLX2McAd3NPx5EXQsB-JFHVJye3x2hCk7eMd1KxLhDbaDSC5iNrvN6_a-ewGx_9dMD1WDR-cHLLeUOJQX2ZL6xQ0BH6uJbmrNVBIl-T47WMWeF9WiClvwgN1wZlTaz3cr2sU4XMxX-oi4zJtIUengAizxZZruLR1OjzcNBpwMJQLtTgZ',
    specifications: ['CBCT 3D Maxillo-facial scan', 'Simulated implant previews', 'AI caries pre-detect technology']
  },
  {
    id: 2,
    title: 'Advanced Treatment Operatory',
    desc: 'All Ergonomic A-dec luxury surgical chairs, shadow-neutral operative LEDs, and localized aerosol extraction systems for safety-first care.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYN7epRNhmxWaMOgexPSUzCxXQ-CvhPP1-Kt2sllpf73pEEVw-iddyqrl7_JqY5ZXVeW41Nie7ceD8GF7onaJWWhunA2GA3JfDoeGhRwgJYRiqPL33NcsOK19K8eceXIOTpJ1tpHC5-xLpESsNah1PHXopDLA25wDHE7a54R-e7NbPBDeAso6r4zkmwm4cys_eDDbLNGvpqfPrp49WA7Q5ljEl1Vfs4bYtWslepAkpRDS3tG1jHTOTbfiqaEa-_a_nyXp_NoeAVVNl',
    specifications: ['Ergonomic ultra-leather design', 'Fibre-optic handpieces', 'Hepa-14 cleanroom aeration']
  }
];

export default function Facilities() {
  const [activeIdx, setActiveIdx] = useState(1); // Default center (High-Definition Diagnostic Hub)
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const cyclePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? FACILITIES.length - 1 : prev - 1));
  };

  const cycleNext = () => {
    setActiveIdx((prev) => (prev === FACILITIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden relative border-b border-gray-100">
      
      {/* Background aesthetics */}
      <div className="absolute top-1/2 left-0 right-0 h-40 bg-[#F2A668]/5 blur-[80px] pointer-events-none select-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F2A668] bg-[#F2A668]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Our Dental Sanctuary
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight">
            State-of-the-Art Facilities
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
            Step into a clinic engineered for absolute precision, featuring zero-radiation diagnostic scanners and custom computerized tooth milling routers.
          </p>
        </div>

        {/* 3D Carousel Stage */}
        <div className="relative h-[340px] sm:h-[400px] flex items-center justify-center max-w-5xl mx-auto items-stretch select-none">
          {FACILITIES.map((facility, i) => {
            // Determine structural positions based on current active index
            let position = 'center';
            if (i === (activeIdx === 0 ? FACILITIES.length - 1 : activeIdx - 1)) {
              position = 'left';
            } else if (i === (activeIdx === FACILITIES.length - 1 ? 0 : activeIdx + 1)) {
              position = 'right';
            }

            const isCenter = position === 'center';

            return (
              <motion.div
                key={facility.id}
                onClick={() => {
                  if (!isCenter) {
                    setActiveIdx(i);
                  }
                }}
                className={`absolute w-[78%] sm:w-[60%] max-w-[580px] h-[250px] sm:h-[300px] rounded-2xl overflow-hidden glass-effect transition-all duration-500 cursor-pointer ${
                  isCenter 
                    ? 'z-30 opacity-100 border-[#F2A668] border-2 scale-105 shadow-xl' 
                    : 'z-20 opacity-40 scale-90 blur-[1px]'
                }`}
                style={{
                  transform: 
                    position === 'left' 
                      ? 'translateX(-32%) scale(0.9) rotateY(15deg)' 
                      : position === 'right' 
                      ? 'translateX(32%) scale(0.9) rotateY(-15deg)' 
                      : 'translateX(0) scale(1.05) rotateY(0)',
                }}
              >
                {/* Image */}
                <div className="relative w-full h-full group">
                  <img
                    alt={facility.title}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    src={facility.image}
                  />
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-6 opacity-85 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-serif text-lg sm:text-xl font-bold mb-1 flex items-center justify-between">
                      <span>{facility.title}</span>
                      {isCenter && (
                        <button
                          id={`zoom-facility-${facility.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxImg(facility.image);
                          }}
                          className="bg-white/10 hover:bg-white text-white hover:text-black p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer focus:outline-none"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                    </p>
                    <p className="text-white/80 text-xs line-clamp-2 max-w-sm hidden sm:block">
                      {facility.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Manual Slideshow Controller Buttons */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            id="fac-btn-prev"
            onClick={cyclePrev}
            className="w-10 h-10 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-[#F2A668] hover:text-white transition-all cursor-pointer focus:outline-none"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {FACILITIES.map((_, idx) => (
              <button
                id={`fac-dot-${idx}`}
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer focus:outline-none ${
                  activeIdx === idx ? 'w-6 bg-[#F2A668]' : 'w-2 bg-gray-300 hover:bg-[#F2A668]/50'
                }`}
              />
            ))}
          </div>
          <button
            id="fac-btn-next"
            onClick={cycleNext}
            className="w-10 h-10 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-[#F2A668] hover:text-white transition-all cursor-pointer focus:outline-none"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Context Card describing the centered facility */}
        <div className="mt-12 max-w-2xl mx-auto bg-white/70 backdrop-blur-md border border-gray-200/60 p-6 rounded-2xl shadow-sm text-center">
          <h4 className="font-serif text-lg font-bold text-gray-800 mb-2">
            🔬 Active Showcase: {FACILITIES[activeIdx].title}
          </h4>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {FACILITIES[activeIdx].desc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[#E08A44]">
            {FACILITIES[activeIdx].specifications.map((spec, s) => (
              <div key={s} className="flex items-center gap-1.5 bg-[#F2A668]/15 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{spec}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="absolute top-4 right-4 z-10">
            <button
              id="lightbox-btn-close"
              onClick={() => setLightboxImg(null)}
              className="bg-white/10 hover:bg-white text-white hover:text-black p-2 rounded-full transition-colors focus:outline-none cursor-pointer"
            >
              <Minimize2 className="w-6 h-6" />
            </button>
          </div>
          <div className="relative max-w-5xl max-h-[85vh]">
            <img
              alt="Expanded Facility View"
              className="max-w-full max-h-[85vh] object-contain rounded-lg border border-white/15"
              src={lightboxImg}
            />
          </div>
        </div>
      )}

    </section>
  );
}
