import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Facilities from './components/Facilities';
import ServicesGrid from './components/ServicesGrid';
import TeamSection from './components/TeamSection';
import JournalSection from './components/JournalSection';
import AdminPanel from './components/AdminPanel';
import BookingModal from './components/BookingModal';
import { 
  Heart, 
  Sparkles, 
  Target, 
  Smile, 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle, 
  Clock, 
  Users2, 
  Compass, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setTab] = useState<string>('services');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<string | undefined>(undefined);
  const [bookingTriggerCounter, setBookingTriggerCounter] = useState(0);

  // Stats loaded dynamically to synchronize with the Admin calibations
  const [approvedStats, setApprovedStats] = useState(46);
  const [satisfaction, setSatisfaction] = useState(98.5);

  const syncAdminStats = () => {
    const approved = localStorage.getItem('mithra_kpi_approved');
    if (approved) {
      setApprovedStats(parseFloat(approved));
    }
    const sat = localStorage.getItem('mithra_kpi_satisfaction');
    if (sat) {
      setSatisfaction(parseFloat(sat));
    }
  };

  useEffect(() => {
    syncAdminStats();
  }, [bookingTriggerCounter]);

  // Handle book consultation triggers with custom selections
  const triggerBookingWithService = (serviceTitle: string) => {
    setPreSelectedService(serviceTitle);
    setIsBookingOpen(true);
  };

  const triggerBookingWithDoctor = (docId: string) => {
    // We map docId to the best fit service
    let inferredSvc = 'Cosmetic Dentistry';
    if (docId === 'dr-liuz-smith') {
      inferredSvc = 'Dental Implants';
    } else if (docId === 'dr-daulo-sh') {
      inferredSvc = 'Pediatric Dentistry';
    } else if (docId === 'dr-koz-uron') {
      inferredSvc = 'Invisalign Aligners';
    }
    setPreSelectedService(inferredSvc);
    setIsBookingOpen(true);
  };

  return (
    <div className="font-sans antialiased text-gray-800 bg-[#fbf9f9] min-h-screen flex flex-col justify-between">
      
      {/* Persisted Sticky Appointment Bar (As per spacing spec: persistent booking anchor) */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          id="sticky-btn-book"
          onClick={() => {
            setPreSelectedService(undefined);
            setIsBookingOpen(true);
          }}
          className="bg-[#1b2c35] text-white hover:text-brand px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 focus:outline-none border border-[#F2A668]/30 border-glow"
        >
          <span className="w-2 h-2 rounded-full bg-[#F2A668] animate-ping" />
          <span>Quick Book Appointment</span>
        </button>
      </div>

      {/* Global Navigation Header wrapper */}
      <Header 
        currentTab={currentTab} 
        setTab={(tab) => {
          setTab(tab);
          // Auto scroll to content if home page triggers
          if (tab === 'services') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            setTimeout(() => {
              const el = document.getElementById('view-mount-point');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
        }} 
        openBookingModal={() => {
          setPreSelectedService(undefined);
          setIsBookingOpen(true);
        }}
      />

      {/* Main Hero & State of the Art Carousel only visual on Services / Home route */}
      {currentTab === 'services' && (
        <>
          <Hero 
            onScheduleClick={() => {
              setPreSelectedService(undefined);
              setIsBookingOpen(true);
            }} 
            setTab={setTab}
          />
          <Facilities />
        </>
      )}

      {/* Mount point for pages and tabs */}
      <main id="view-mount-point" className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            
            {/* TAB: SERVICES & HOME LANDING FLOW */}
            {currentTab === 'services' && (
              <div className="bg-white">
                <ServicesGrid onServiceSelectToBook={triggerBookingWithService} />
                
                {/* Visual Section: Quick Reviews or Stats Panel matching prompt output layout */}
                <section className="py-20 bg-gray-100 border-t border-b border-gray-200/50">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                      
                      {/* Left Block card matching patient review illustration and styling parameters */}
                      <div className="bg-white rounded-3xl p-8 border border-gray-250/20 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                        <div className="flex-1 bg-gray-50/60 rounded-2xl p-6 text-center border border-gray-100 w-full">
                          <img 
                            alt="Mithras patient review avatar" 
                            className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-brand/20 select-none object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUwIMNbzcavKkvNcgQTCoTdpr64HPocPCPTm8F0x2Q3fWNlvXotAN9NtJnRQS15fz7h2Dgs6r0n7gJlTYB42ac_QD9fshR4I31BgI9GkfSMAPPoidWpkZgTPVDl17UDBkE9HJvvDn9LtiaThAhCwUPYY-ckfC3dn7rF5t3Nx0NEIIvL5X96ZaIVJoYcYJ--k1F5g61TrIGccsRt5okyVitYEHs3ICMGCBFgKZJw6jqZNurErXmnJ41z0PCllo2w7TY90xjDAQqvqqo"
                          />
                          <div className="text-[#F2A668] text-sm mb-1.5 flex justify-center gap-0.5">
                            <Star className="w-4 h-4 fill-current text-brand" />
                            <Star className="w-4 h-4 fill-current text-brand" />
                            <Star className="w-4 h-4 fill-current text-brand" />
                            <Star className="w-4 h-4 fill-current text-brand" />
                            <Star className="w-4 h-4 fill-current text-brand" />
                          </div>
                          <p className="text-sm font-serif font-bold text-gray-800 italic">"Great service!"</p>
                          <p className="text-[10px] text-gray-400 mt-2 font-semibold">Jane Peterson, Google Reviewer</p>
                        </div>

                        {/* Interactive Stats parameters matching custom colors */}
                        <div className="flex-1 bg-blue-50/70 rounded-2xl p-6 border border-blue-100 flex flex-col justify-center w-full">
                          <h4 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-3">
                            Clinic Performance Indicators
                          </h4>
                          
                          <div className="mb-4">
                            <div className="text-4xl font-light text-[#E08A44] font-serif leading-none">
                              &gt;{satisfaction}%
                            </div>
                            <p className="text-xs text-gray-500 font-semibold mt-1">Current satisfaction score</p>
                          </div>

                          <div>
                            <div className="text-2xl font-light text-[#F2A668] font-serif leading-none">
                              &gt;{approvedStats}%
                            </div>
                            <p className="text-xs text-gray-500 font-semibold mt-1">Approved statistics margin</p>
                          </div>

                          <button 
                            id="btn-nav-to-admin-stats"
                            onClick={() => setTab('admin')}
                            className="text-left text-[10px] text-[#E08A44] hover:text-[#1b2c35] font-bold uppercase tracking-wider mt-4 flex items-center gap-1 focus:outline-none cursor-pointer"
                          >
                            <span>Operations console link</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Right Block: Quality Commitment values */}
                      <div className="bg-[#1b2c35] text-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-[#F2A668]/5 rounded-full blur-[70px] pointer-events-none select-none"></div>
                        
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F2A668] block mb-2">Hospitality Standards</span>
                          <h4 className="font-serif text-2xl sm:text-3xl font-bold mb-4">Patient-First Restorative Ethics</h4>
                          <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-6">
                            We recognize that clinical excellence is only half of the perfect dental service. Rebuilding client confidence starts by replacing clinical anxiety with transparent, personalized hospitality.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                          <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl">
                            <Check className="w-4 h-4 text-brand" />
                            <span>100% Pain-Neutral options</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl">
                            <Check className="w-4 h-4 text-brand" />
                            <span>Single-visit crowns tech</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* TAB: ABOUT CLINIC PROTOCOLS */}
            {currentTab === 'about' && (
              <section className="py-16 bg-white min-h-[60vh]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Grid blocks */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
                    <div className="lg:col-span-7">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand bg-brand/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
                        Our Visionary Legacy
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 leading-tight mb-6">
                        Complete Restoration Designed Around Comfort and Perfect Hygiene
                      </h2>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans mb-4">
                        Established in Erode, Tamil Nadu, Mithra’s Dental S represents a standard in surgical dentistry and high-end cosmetics. Guided by computer diagnostics and high-resolution cameras, we completely alleviate physical pain during root canals, alignments, and implant placements.
                      </p>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans">
                        Our clinical layout guarantees a sterile workspace, adhering strictly to HEPA-aerated cleanroom rules. We integrate our in-house millwork system, ensuring patients leave with durable custom prosthetics in a single visit if desired.
                      </p>
                    </div>

                    <div className="lg:col-span-5 relative">
                      {/* Overlapping glass components */}
                      <div className="bg-gradient-to-tr from-[#1b2c35] to-[#25424f] rounded-3xl p-8 text-white shadow-xl">
                        <Heart className="w-10 h-10 text-brand mb-4 animate-pulse" />
                        <h4 className="font-serif text-lg font-bold mb-2">Our Quality Commitment</h4>
                        <ul className="space-y-3.5 text-xs text-white/90">
                          <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand flex-shrink-0" /> Zero-Radiation CBCT Scanner Panels</li>
                          <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand flex-shrink-0" /> Fast-acting local anesthetics</li>
                          <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand flex-shrink-0" /> Full mouth prosthetic alignments</li>
                          <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-brand flex-shrink-0" /> Pediatric behavior monitoring</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Core Values row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
                    <div className="p-4">
                      <span className="p-3 bg-brand/10 text-brand rounded-2xl inline-block mb-4">
                        <Compass className="w-6 h-6" />
                      </span>
                      <h4 className="font-serif text-lg font-bold text-gray-900 mb-2">Aesthetic Brilliance</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        We model your tooth shapes using digital golden-ratio parameters so restorations fit seamlessly with your facial contours.
                      </p>
                    </div>

                    <div className="p-4">
                      <span className="p-3 bg-emerald-500/10 text-emerald-600 rounded-2xl inline-block mb-4">
                        <ShieldCheck className="w-6 h-6" />
                      </span>
                      <h4 className="font-serif text-lg font-bold text-gray-900 mb-2">Zero-Pain Technology</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Using advanced micro-fine instruments and dynamic desensitizers, we minimize dental discomfort up to 90%.
                      </p>
                    </div>

                    <div className="p-4">
                      <span className="p-3 bg-blue-500/10 text-blue-600 rounded-2xl inline-block mb-4">
                        <Users2 className="w-6 h-6" />
                      </span>
                      <h4 className="font-serif text-lg font-bold text-gray-900 mb-2">Honest Hospitality</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        No hidden clinical line fees, no unrequested operations. We outline costs transparency before the procedure.
                      </p>
                    </div>
                  </div>

                </div>
              </section>
            )}

            {/* TAB: THE CLINICAL TEAM OF SPECIALISTS */}
            {currentTab === 'team' && (
              <TeamSection onSelectDoctorToBook={triggerBookingWithDoctor} />
            )}

            {/* TAB: DENTAL INTEL JOURNAL */}
            {currentTab === 'journal' && (
              <JournalSection />
            )}

            {/* TAB: CLINIC CONTACT MAPS AND INQUIRY */}
            {currentTab === 'contact' && (
              <section className="py-16 bg-white min-h-[70vh]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                    
                    {/* Left Column info details */}
                    <div className="bg-gray-50 rounded-3xl p-8 border border-gray-150/60 flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#E08A44] bg-[#F2A668]/15 px-3 py-1 rounded-full inline-block mb-3">
                          Direct Coordinates
                        </span>
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                          Reach Mithra's Clinic Staff
                        </h2>
                        
                        <div className="space-y-6">
                          
                          <div className="flex gap-4">
                            <span className="w-10 h-10 rounded-xl bg-[#F2A668]/10 text-brand flex items-center justify-center flex-shrink-0">
                              <Phone className="w-5 h-5" />
                            </span>
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 block uppercase">Phone Desk</span>
                              <a className="text-base font-bold text-[#E08A44] hover:underline" href="tel:09384598991">
                                093845 98991
                              </a>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <span className="w-10 h-10 rounded-xl bg-[#F2A668]/10 text-brand flex items-center justify-center flex-shrink-0">
                              <MapPin className="w-5 h-5" />
                            </span>
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 block uppercase">Physical Facility</span>
                              <p className="text-sm font-semibold text-gray-800 leading-relaxed">
                                220/1, EVN Rd, opp. Govt Hospital, near rohini medicals, Erode, Tamil Nadu 638009
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <span className="w-10 h-10 rounded-xl bg-[#F2A668]/10 text-brand flex items-center justify-center flex-shrink-0">
                              <Mail className="w-5 h-5" />
                            </span>
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 block uppercase">Clinical Inquiries</span>
                              <p className="text-sm font-semibold text-gray-800 hover:underline">
                                datazynch@gmail.com
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <span className="w-10 h-10 rounded-xl bg-[#F2A668]/10 text-brand flex items-center justify-center flex-shrink-0">
                              <Clock className="w-5 h-5" />
                            </span>
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 block uppercase">OPD Times</span>
                              <p className="text-sm font-semibold text-gray-800">
                                Mon - Sat: 10am–2pm, 5–8pm | Fri: 9am-2pm
                              </p>
                            </div>
                          </div>

                        </div>
                      </div>

                      <div className="pt-6 border-t mt-8">
                        {/* Maps linkage triggers */}
                        <a
                          id="btn-open-gmaps"
                          href="https://www.google.com/maps/search/?api=1&query=Mithras+Dental+S+EVN+Rd+opp+Govt+Hospital+Erode+Tamil+Nadu"
                          target="_blank"
                          rel="noreferrer"
                          className="w-full bg-[#1b2c35] text-white hover:bg-black font-semibold text-xs py-3.5 rounded-xl uppercase tracking-wider text-center flex items-center justify-center gap-2"
                        >
                          <span>Spawn in Google Maps</span>
                          <ArrowRight className="w-4 h-4 text-brand" />
                        </a>
                      </div>

                    </div>

                    {/* Right column Form feedback triggers */}
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        alert('Inquiry received. A dental coordinator will contact you shortly.');
                        e.currentTarget.reset();
                      }}
                      className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Leave a Dental Message</h3>
                        <p className="text-xs text-gray-400 mb-6">Have an Invisalign query, or wish to schedule emergency extraction details?</p>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">Your Name</label>
                            <input
                              id="cnt-input-name"
                              type="text"
                              required
                              placeholder="e.g. Michael Smith"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand/50 focus:border-brand bg-white text-sm focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">Email Address</label>
                            <input
                              id="cnt-input-email"
                              type="email"
                              required
                              placeholder="e.g. michael@example.com"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand/50 focus:border-brand bg-white text-sm focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">Your message details</label>
                            <textarea
                              id="cnt-textarea-msg"
                              required
                              rows={4}
                              placeholder="Tell us what you are experiencing..."
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand/50 focus:border-brand bg-white text-sm focus:outline-none"
                            />
                          </div>
                        </div>

                      </div>

                      <button
                        id="cnt-btn-send"
                        type="submit"
                        className="w-full bg-[#F2A668] hover:bg-[#E08A44] hover:shadow-lg text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl mt-6 cursor-pointer"
                      >
                        Send message lines
                      </button>
                    </form>

                  </div>

                </div>
              </section>
            )}

            {/* TAB: OPERATIONS CONTROL CENTER */}
            {currentTab === 'admin' && (
              <AdminPanel 
                bookingTriggerCounter={bookingTriggerCounter}
                onUpdateCount={() => setBookingTriggerCounter(prev => prev + 1)} 
              />
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Interactive Footer */}
      <Footer 
        setTab={(tab) => {
          setTab(tab);
          // Scroll smoothly to mount point
          setTimeout(() => {
            const el = document.getElementById('view-mount-point');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }} 
        openBookingModal={() => {
          setPreSelectedService(undefined);
          setIsBookingOpen(true);
        }}
      />

      {/* PERSISTENT PORTAL MODAL INTERACTION */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preSelectedService={preSelectedService}
        onBookingAdded={() => setBookingTriggerCounter(prev => prev + 1)}
      />

    </div>
  );
}
