import React from 'react';
import { Phone, MapPin, ArrowRight, Clock, Star, Landmark } from 'lucide-react';

interface FooterProps {
  setTab: (tab: string) => void;
  openBookingModal: () => void;
}

export default function Footer({ setTab, openBookingModal }: FooterProps) {
  const handleMapClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Open google maps directions directly for this location
    window.open("https://www.google.com/maps/search/?api=1&query=Mithras+Dental+S+EVN+Rd+opp+Govt+Hospital+Erode+Tamil+Nadu", "_blank");
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-16 relative overflow-hidden">
      {/* Absolute glass hue overlay */}
      <div className="absolute inset-0 bg-brand/5 backdrop-blur-[1px] pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo & Info */}
          <div className="col-span-1 flex flex-col items-start">
            <img 
              alt="Mithra's Dental S Footer Logo" 
              className="h-20 w-auto mb-6" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwSCS5nk7SDCJ02SVoNSqrAfRzBTzrAtQ9zJvUUjvQkcYlZoQ1rnQBABHGua4dK71HtO74ZUGE6I8BRvReeOM9JcQV4ejisGOe3VxxbNmXRiyH8eB2qtFTNIusY27kljsvn1sk2p2n0BqN4cVohT3TOUtduOcagm8ZI5rRW4OZNLAEXQz7rgAFzFC7TvhFWxkJ4joL1k1hspvZigmGSstpRiOMzIpzSQ9ckTv-iYE3k8lE3bSYwsEmV0bw4af5yuTi4nmMHuvPEdf-"
            />
            <p className="text-sm text-gray-600 font-serif leading-relaxed">
              Advanced dental care, cosmetic dentistry, teeth whitening, implants, and family dental services at maximum clinical quality.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="flex items-center gap-1 text-xs text-brand-dark bg-brand/10 px-2.5 py-1 rounded-full font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>4.9 Clinic Rating</span>
              </span>
            </div>
          </div>

          {/* Contact & Address */}
          <div className="col-span-1">
            <h4 className="font-serif text-lg text-gray-900 font-semibold mb-6">Contact Us</h4>
            
            <p className="text-sm text-gray-600 mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-[#F2A668]">
                <Phone className="w-4 h-4" />
              </span>
              <a className="hover:text-[#F2A668] transition-colors font-semibold" href="tel:09384598991">
                093845 98991
              </a>
            </p>

            <div className="text-sm text-gray-600 leading-relaxed flex items-start gap-3 mb-4">
              <span className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-[#F2A668] mt-1 flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <span>
                220/1, EVN Rd, opp. Govt Hospital, near rohini medicals, Erode, Tamil Nadu 638009
              </span>
            </div>

            <button
              id="footer-btn-directions"
              onClick={handleMapClick}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F2A668]/15 text-[#E08A44] hover:bg-[#F2A668] hover:text-white px-4 py-2 rounded-full transition-all shadow-sm cursor-pointer focus:outline-none"
            >
              Get Directions: 5 mins
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Hours */}
          <div className="col-span-1">
            <h4 className="font-serif text-lg text-gray-900 font-semibold mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium flex items-center gap-1.5 text-gray-700">
                  <Clock className="w-3.5 h-3.5 text-brand" />
                  Monday - Saturday
                </span>
                <span className="font-semibold text-right">10am–2pm, 5–8pm</span>
              </li>
              <li className="flex justify-between pt-1">
                <span className="font-medium flex items-center gap-1.5 text-gray-700">
                  <Clock className="w-3.5 h-3.5 text-brand" />
                  Friday Special Hours
                </span>
                <span className="font-semibold text-right">9am–2pm, 5–8pm</span>
              </li>
              <li className="flex justify-between border-t border-gray-100 pt-3 text-gray-400">
                <span className="font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-300" />
                  Sunday
                </span>
                <span className="font-semibold">Closed</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="font-serif text-lg text-gray-900 font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              {['Services', 'About', 'Team', 'Journal', 'Admin'].map((link) => (
                <li key={link}>
                  <button
                    id={`footer-link-${link.toLowerCase()}`}
                    onClick={() => setTab(link.toLowerCase())}
                    className="hover:text-[#F2A668] transition-colors flex items-center gap-2 text-left w-full cursor-pointer focus:outline-none"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F2A668]/50"></span>
                    {link === 'About' ? 'About Us' : link === 'Team' ? 'The Team' : link === 'Admin' ? 'Admin Panel' : link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Mithra's Dental S. All rights reserved. Registered Complete Dental Care Hub.
        </div>
      </div>
    </footer>
  );
}
