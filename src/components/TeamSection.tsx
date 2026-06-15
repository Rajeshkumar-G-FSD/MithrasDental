import React from 'react';
import { DENTISTS } from '../data';
import { Dentist } from '../types';
import { Star, ShieldAlert, Award, Calendar, ExternalLink, Heart } from 'lucide-react';

interface TeamSectionProps {
  onSelectDoctorToBook: (dentistId: string) => void;
}

export default function TeamSection({ onSelectDoctorToBook }: TeamSectionProps) {
  // Let's attach customized active schedules to help the user choose!
  const getAvailabilitySchedule = (dentistId: string) => {
    switch (dentistId) {
      case 'dr-liuz-smith': return 'Mon, Wed, Sat (9am - 2pm)';
      case 'dr-koz-uron': return 'Tue, Thu, Fri (5pm - 8pm)';
      case 'dr-daulo-sh': return 'Mon, Fri (10am - 2pm, 5pm - 8pm)';
      default: return 'Weekdays (By Schedule Only)';
    }
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F2A668] bg-[#F2A668]/15 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Our Elite Clinical Staff
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
            Meet Our Professional Doctors
          </h2>
          <p className="mt-4 text-sm text-gray-500 max-w-xl mx-auto">
            Our multi-disciplinary coordinators hold credentials from top dental colleges and specialize in implantology and digital aesthetic alignments.
          </p>
        </div>

        {/* Dentists list grid of cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DENTISTS.map((doc) => (
            <div 
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200/40 flex flex-col justify-between"
            >
              
              {/* Doctor Image Block with Badge overlays */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-gray-50 select-none">
                <img 
                  alt={doc.name}
                  className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500 hover:scale-[1.03]"
                  src={doc.image}
                />
                
                {/* Clinic Certification overlays */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white py-1 px-3 rounded-full text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 border border-white/10">
                  <Award className="w-3.5 h-3.5 text-[#F2A668]" />
                  <span>Licensed Specialist</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-[#F2A668] text-white py-1.5 px-3 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{doc.rating} / 5.0</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <h4 className="font-serif text-xl font-bold text-gray-900 mb-0.5 leading-snug">
                      {doc.name}
                    </h4>
                    <p className="text-xs text-[#E08A44] font-semibold tracking-wide">
                      {doc.role}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed mb-5 font-sans">
                    {doc.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="mb-5">
                    <h5 className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mb-2">Core Clinical Specialties</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {doc.specialties.map((spec, s) => (
                        <span 
                          key={s}
                          className="bg-[#1b2c35]/5 text-[#1b2c35] text-[10px] font-semibold px-2.5 py-1 rounded-md"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Availability schedule details */}
                  <div className="mb-6 p-3 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-3">
                    <span className="p-2 bg-brand/10 text-brand rounded-xl">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="text-[9px] font-bold uppercase text-gray-400 block tracking-widest leading-none">Weekly Rosters</span>
                      <span className="text-xs font-bold text-slate-800 tracking-tight block mt-1">
                        {getAvailabilitySchedule(doc.id)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Booking Trigger buttons */}
                <button
                  id={`btn-book-doc-${doc.id}`}
                  onClick={() => onSelectDoctorToBook(doc.id)}
                  className="w-full bg-[#1b2c35] hover:bg-black text-white hover:text-[#F2A668] text-xs font-bold py-3.5 rounded-xl uppercase tracking-wider transition-colors shadow-sm focus:outline-none cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Heart className="w-3.5 h-3.5 fill-current text-white group-hover:text-[#F2A668]" />
                  <span>Request Session with {doc.name.split(' ')[1]}</span>
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
