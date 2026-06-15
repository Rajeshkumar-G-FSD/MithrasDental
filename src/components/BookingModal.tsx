import React, { useState, useEffect } from 'react';
import { Appointment, Dentist } from '../types';
import { DENTISTS, SERVICES } from '../data';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle, 
  Search, 
  Trash2, 
  Award,
  Clock3
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
  onBookingAdded?: () => void;
}

export default function BookingModal({ isOpen, onClose, preSelectedService, onBookingAdded }: BookingModalProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'track'>('book');
  
  // Form States
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDentist, setSelectedDentist] = useState(DENTISTS[0].id);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  
  const [bookingSuccess, setBookingSuccess] = useState<Appointment | null>(null);

  // Tracker states
  const [searchQuery, setSearchQuery] = useState('');
  const [trackedAppointments, setTrackedAppointments] = useState<Appointment[]>([]);
  const [trackerMessage, setTrackerMessage] = useState('');

  // Auto-fill selected service if triggered from a card
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService);
      // Auto-assign logical doctor based on specialties
      if (preSelectedService.toLowerCase().includes('implant')) {
        setSelectedDentist('dr-liuz-smith');
      } else if (preSelectedService.toLowerCase().includes('whitening') || preSelectedService.toLowerCase().includes('cosmetic') || preSelectedService.toLowerCase().includes('invisalign')) {
        setSelectedDentist('dr-koz-uron');
      } else {
        setSelectedDentist('dr-daulo-sh');
      }
    }
  }, [preSelectedService, isOpen]);

  // Generate tomorrow and next 10 consecutive weekdays for our inline scheduling dropdown
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      // Skip Sundays
      if (nextDate.getDay() !== 0) {
        dates.push({
          formatted: nextDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          raw: nextDate.toISOString().split('T')[0]
        });
      }
    }
    return dates;
  };

  const datesList = getAvailableDates();

  // Set default date when datesList is computed
  useEffect(() => {
    if (datesList.length > 0 && !selectedDate) {
      setSelectedDate(datesList[0].raw);
    }
  }, [selectedDate]);

  const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '01:30 PM', '02:30 PM', '03:30 PM', '05:00 PM', '06:00 PM', '07:00 PM'];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !email.trim() || !phone.trim() || !selectedDate) {
      alert('Please fill out all required clinical contact lines.');
      return;
    }

    const uniqueId = 'MITHRA-' + Math.floor(1000 + Math.random() * 9000);
    const newAppointment: Appointment = {
      id: uniqueId,
      patientName: patientName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      dentistId: selectedDentist,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      notes: notes.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    // Store in LocalStorage
    const existing = localStorage.getItem('mithra_appointments');
    const appointments: Appointment[] = existing ? JSON.parse(existing) : [];
    appointments.push(newAppointment);
    localStorage.setItem('mithra_appointments', JSON.stringify(appointments));

    setBookingSuccess(newAppointment);
    
    // Call trigger update
    if (onBookingAdded) {
      onBookingAdded();
    }

    // Reset Form fields
    setPatientName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  const handleTrackerSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setTrackerMessage('Please supply your booking email or telephone number.');
      setTrackedAppointments([]);
      return;
    }

    const existing = localStorage.getItem('mithra_appointments');
    const appointments: Appointment[] = existing ? JSON.parse(existing) : [];
    
    // Filter matching
    const filtered = appointments.filter(
      (appt) => appt.email.toLowerCase() === query || appt.phone.includes(query)
    );

    if (filtered.length === 0) {
      setTrackerMessage('No active appointments matched that credential.');
      setTrackedAppointments([]);
    } else {
      setTrackerMessage('');
      setTrackedAppointments(filtered.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  };

  const handleCancelAppointment = (id: string) => {
    if (!confirm('Are you strictly sure you wish to cancel this scheduled treatment?')) {
      return;
    }

    const existing = localStorage.getItem('mithra_appointments');
    const appointments: Appointment[] = existing ? JSON.parse(existing) : [];
    
    const updated = appointments.map((appt) => {
      if (appt.id === id) {
        return { ...appt, status: 'Cancelled' as const };
      }
      return appt;
    });

    localStorage.setItem('mithra_appointments', JSON.stringify(updated));
    
    // Refresh display
    setTrackedAppointments(updated.filter(
      (appt) => appt.email.toLowerCase() === searchQuery.trim().toLowerCase() || appt.phone.includes(searchQuery.trim().toLowerCase())
    ));

    if (onBookingAdded) {
      onBookingAdded();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-150 w-full max-w-2xl overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[85vh]">
        
        {/* Dynamic header */}
        <div className="bg-[#1b2c35] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-[#F2A668] animate-bounce" />
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold font-serif">Mithra's Scheduling Portal</h3>
              <p className="text-[11px] text-white/70">Reserve your treatment slots instantaneously</p>
            </div>
          </div>
          <button 
            id="book-btn-close-portal"
            onClick={onClose}
            className="hover:bg-white/10 p-2 rounded-full text-white/90 focus:outline-none transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Port tabs selector */}
        <div className="flex border-b border-gray-100 bg-gray-50/50">
          <button
            id="tab-setup-booking"
            onClick={() => {
              setActiveTab('book');
              setBookingSuccess(null);
            }}
            className={`flex-1 text-center py-3.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus:outline-none ${
              activeTab === 'book' 
                ? 'text-[#F2A668] border-b-2 border-[#F2A668] bg-white font-serif font-bold' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100/40'
            }`}
          >
            📅 Schedule Consultation
          </button>
          <button
            id="tab-track-booking"
            onClick={() => setActiveTab('track')}
            className={`flex-1 text-center py-3.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer focus:outline-none ${
              activeTab === 'track' 
                ? 'text-[#F2A668] border-b-2 border-[#F2A668] bg-white font-serif font-bold' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100/40'
            }`}
          >
            🔍 Track/Cancel Appointments
          </button>
        </div>

        {/* Main Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#fbfbfb]">
          
          {/* TAB 1: BOOKING SCHEDULER FORM */}
          {activeTab === 'book' && (
            <div>
              {bookingSuccess ? (
                <div className="text-center py-8 px-4 bg-emerald-50/40 rounded-2xl border border-emerald-200/50">
                  <span className="mx-auto w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 scale-105">
                    <CheckCircle className="w-8 h-8" />
                  </span>
                  <h4 className="font-serif text-xl font-bold text-gray-900 mb-2">Slot Booked Successfully!</h4>
                  <p className="text-sm text-gray-600 max-w-sm mx-auto mb-6">
                    Your appointment request has been logged. Our nurse will verify availability and confirm your schedule shortly.
                  </p>

                  <div className="max-w-md mx-auto text-left bg-white border border-gray-200 p-5 rounded-2xl shadow-sm mb-6">
                    <div className="flex justify-between border-b pb-2 mb-2 text-xs">
                      <span className="text-gray-400 font-bold uppercase">Booking Reference</span>
                      <span className="text-brand-dark font-mono font-bold text-sm bg-brand/10 px-2 py-0.5 rounded">{bookingSuccess.id}</span>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <p><strong className="text-gray-600">Patient:</strong> {bookingSuccess.patientName}</p>
                      <p><strong className="text-gray-600">Specialist:</strong> {DENTISTS.find(d => d.id === bookingSuccess.dentistId)?.name || 'Consultant'}</p>
                      <p><strong className="text-gray-600">Clinical Focus:</strong> {bookingSuccess.service}</p>
                      <p><strong className="text-gray-600">Date & Time:</strong> {bookingSuccess.date} at <span className="text-brand-dark font-semibold">{bookingSuccess.time}</span></p>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-center max-w-xs mx-auto">
                    <button
                      id="suc-btn-track-it"
                      onClick={() => {
                        setSearchQuery(bookingSuccess.email);
                        setActiveTab('track');
                        setBookingSuccess(null);
                        // Trigger lookup instantly
                        setTimeout(() => handleTrackerSearch(), 10);
                      }}
                      className="flex-1 bg-brand text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
                    >
                      Track Request
                    </button>
                    <button
                      id="suc-btn-new-one"
                      onClick={() => setBookingSuccess(null)}
                      className="flex-1 bg-gray-100 text-gray-600 text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-colors hover:bg-gray-200 focus:outline-none"
                    >
                      New Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  
                  {/* Row 1: Personal Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Patient Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          id="book-input-name"
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Active Phone Line *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input
                          id="book-input-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 093845 98991"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email address */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        id="book-input-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. datazynch@gmail.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Selection Choices */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Consultant Doctor
                      </label>
                      <select
                        id="book-select-dentist"
                        value={selectedDentist}
                        onChange={(e) => setSelectedDentist(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      >
                        {DENTISTS.map((d) => (
                          <option key={d.id} value={d.id}>{d.name} ({d.role.split(' ')[0]})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Service Requested
                      </label>
                      <select
                        id="book-select-service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date selection & Time selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Preferred Treatment Date *
                      </label>
                      <select
                        id="book-select-date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      >
                        {datesList.map((d) => (
                          <option key={d.raw} value={d.raw}>{d.formatted}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                        Preferred Timing Slot *
                      </label>
                      <select
                        id="book-select-time"
                        required
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      >
                        {timeSlots.map((ts) => (
                          <option key={ts} value={ts}>{ts}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Remarks / Notes */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-1">
                      Do you have tooth coordinates, pain signs or special specifications?
                    </label>
                    <div className="relative">
                      <span className="absolute top-3 left-3 text-gray-400">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <textarea
                        id="book-textarea-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Extreme sensitivity to cold fluids, upper left crown feels slightly loose."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#F2A668]/50 focus:border-[#F2A668] bg-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submission line */}
                  <div className="pt-2">
                    <button
                      id="book-btn-submit"
                      type="submit"
                      className="w-full bg-[#F2A668] hover:bg-[#E08A44] hover:shadow-lg text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none"
                    >
                      Authenticate and Request Appointment
                    </button>
                    <p className="text-center text-[10px] text-gray-400 mt-2">
                      🔒 Your clinical patient data is fully safe and secure inside your browser space.
                    </p>
                  </div>

                </form>
              )}
            </div>
          )}

          {/* TAB 2: APPOINTMENT TRACKER */}
          {activeTab === 'track' && (
            <div className="space-y-6">
              
              <div className="bg-white border border-gray-200 p-4 rounded-2xl shadow-sm">
                <h4 className="text-sm font-serif font-bold text-gray-800 mb-1">Dental Reservation Query</h4>
                <p className="text-xs text-gray-400 mb-4">Input your registered email line or phone coordinate to review appointments</p>
                
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      id="track-input-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. computer@email.com or 093845"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand/50 focus:border-brand bg-white text-sm focus:outline-none"
                      onKeyDown={(e) => e.key === 'Enter' && handleTrackerSearch()}
                    />
                  </div>
                  <button
                    id="track-btn-search"
                    onClick={handleTrackerSearch}
                    className="bg-[#1b2c35] text-white hover:bg-black font-semibold text-xs uppercase tracking-wider px-5 rounded-xl transition-colors cursor-pointer"
                  >
                    Query
                  </button>
                </div>

                {trackerMessage && (
                  <p className="text-xs text-[#E08A44] font-semibold mt-2.5 bg-brand/5 p-2 rounded-lg border border-[#F2A668]/15 text-center">
                    ⚠️ {trackerMessage}
                  </p>
                )}
              </div>

              {/* Display Result Items list */}
              {trackedAppointments.length > 0 ? (
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                    Found ({trackedAppointments.length}) Treatment Record(s)
                  </h5>

                  {trackedAppointments.map((appt) => {
                    const doc = DENTISTS.find(d => d.id === appt.dentistId);
                    
                    return (
                      <div 
                        key={appt.id}
                        className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm relative hover:border-gray-300 transition-colors"
                      >
                        {/* Status chip */}
                        <div className="absolute top-4 right-4 flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                            appt.status === 'Confirmed' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : appt.status === 'Cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {appt.status}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono font-bold text-gray-400 block mb-1">
                          Ref ID: {appt.id}
                        </span>

                        <h6 className="font-serif font-bold text-gray-900 text-base mb-2">
                          {appt.service}
                        </h6>

                        {/* Summary specifications grids */}
                        <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs text-gray-500 mb-3 bg-gray-50/70 p-2.5 rounded-xl">
                          <p><strong>Doctor:</strong> {doc?.name || 'Surgical Team'}</p>
                          <p><strong>Patient:</strong> {appt.patientName}</p>
                          <p className="col-span-2 flex items-center gap-1">
                            <Clock3 className="w-3.5 h-3.5 text-brand" />
                            <span>Schedule Date: <strong className="text-gray-700">{appt.date}</strong> at <strong className="text-[#E08A44]">{appt.time}</strong></span>
                          </p>
                        </div>
                        
                        {appt.notes && (
                          <p className="text-xs text-gray-500 bg-amber-50/30 p-2 rounded-lg border border-amber-100/50 italic mb-3">
                            " {appt.notes} "
                          </p>
                        )}

                        {/* Options button actions */}
                        {appt.status !== 'Cancelled' && (
                          <div className="flex justify-end pt-1">
                            <button
                              id={`cancel-appt-${appt.id}`}
                              onClick={() => handleCancelAppointment(appt.id)}
                              className="text-red-500 hover:text-red-700 font-semibold text-xs flex items-center gap-1 focus:outline-none cursor-pointer py-1 px-2.5 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Request Cancellation
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400 bg-white border border-dashed border-gray-200 rounded-3xl">
                  <Clock className="w-10 h-10 mx-auto text-gray-300 mb-3" />
                  <p className="text-sm font-medium">No treatments active on screen</p>
                  <p className="text-xs mt-1 max-w-xs mx-auto">Use the Booking form to schedule a physical check-up or cosmetic treatment.</p>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
