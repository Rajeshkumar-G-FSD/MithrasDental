import React, { useState } from 'react';
import { Menu, X, Calendar, UserCheck } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  openBookingModal: () => void;
}

export default function Header({ currentTab, setTab, openBookingModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Services', value: 'services' },
    { label: 'About Us', value: 'about' },
    { label: 'The Team', value: 'team' },
    { label: 'Journal', value: 'journal' },
    { label: 'Contact', value: 'contact' },
    { label: 'Admin Panel', value: 'admin', icon: UserCheck }
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-40 bg-transparent transition-all duration-300 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center bg-transparent py-2">
          
          {/* Logo */}
          <button 
            id="btn-logo-home"
            onClick={() => setTab('services')} 
            className="flex-shrink-0 flex items-center gap-3 w-1/4 group text-left cursor-pointer focus:outline-none"
          >
            <img 
              alt="Mithra's Dental S Logo" 
              className="h-10 w-auto transition-transform group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0gadrNp08rMBz4RRUtIYv639J9AyJFTA2M4DsSEtpEsGCIEhocZRSHb1XCmnHf7A5ucVhZUryzYi4U6P-FwWMc_fkrdh6MrrUSiSR77QyYcL-zDN2p5GxhkxIBcmfkxc3L-3C8vnSawHQKtlSA6hW5lLuqA4DVtoLvPtu4AMVHvVmdiDAuliccbQYUewFsDSk6YKfQUUPK2xwfSvItv5fQyqDOysnrgbe80XpLmp9OZI9kQZ3HZK-i1bQSSCh_w3MjNBaq0lhHK69"
            />
            <span className="font-serif text-lg font-semibold tracking-wide uppercase leading-tight text-white">
              Mithra's<br />
              <span className="text-xs font-sans tracking-widest text-[#F2A668] block">Dental S</span>
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center space-x-6 lg:space-x-8 w-2/4">
            {menuItems.map((item) => (
              <button
                id={`nav-${item.value}`}
                key={item.value}
                onClick={() => setTab(item.value)}
                className={`text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer relative py-1 focus:outline-none ${
                  currentTab === item.value 
                    ? 'text-[#F2A668]' 
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1">
                  {item.icon && <item.icon className="w-3.5 h-3.5" />}
                  {item.label}
                </span>
                {currentTab === item.value && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F2A668]" />
                )}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center justify-end w-1/4">
            <button
              id="btn-header-book"
              onClick={openBookingModal}
              className="bg-[#F2A668] hover:bg-[#E08A44] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-md focus:outline-none cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center justify-end w-1/4">
            <button 
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="text-white hover:text-[#F2A668] focus:outline-none p-1 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#1b2c35]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-6 px-6 transition-all duration-300">
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <button
                id={`nav-mob-${item.value}`}
                key={item.value}
                onClick={() => {
                  setTab(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`text-sm font-semibold uppercase tracking-wider py-2 text-left cursor-pointer focus:outline-none flex items-center gap-2 ${
                  currentTab === item.value 
                    ? 'text-[#F2A668]' 
                    : 'text-white/90 hover:text-[#F2A668]'
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4" />}
                {item.label}
              </button>
            ))}
            <button
              id="btn-mob-menu-book"
              onClick={() => {
                openBookingModal();
                setMobileMenuOpen(false);
              }}
              className="bg-[#F2A668] hover:bg-[#E08A44] text-white py-3 rounded-full text-center text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
