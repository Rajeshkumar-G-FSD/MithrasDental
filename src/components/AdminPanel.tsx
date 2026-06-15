import React, { useState, useEffect } from 'react';
import { Appointment } from '../types';
import { DENTISTS } from '../data';
import { 
  CheckCircle, 
  XSquare, 
  Calendar, 
  Edit3, 
  TrendingUp, 
  Users2, 
  Award, 
  Smile, 
  ClipboardList, 
  Trash2, 
  ListFilter,
  Save,
  Check
} from 'lucide-react';

interface AdminPanelProps {
  onUpdateCount?: () => void;
  bookingTriggerCounter: number;
}

export default function AdminPanel({ onUpdateCount, bookingTriggerCounter }: AdminPanelProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterDentist, setFilterDentist] = useState<string>('All');
  
  // Custom interactive clinic parameters
  const [patientSatisfaction, setPatientSatisfaction] = useState(98.5);
  const [approvedStats, setApprovedStats] = useState(46.0);
  const [isEditingKPI, setIsEditingKPI] = useState(false);

  // Reschedule popup helper states
  const [reschedulingApptId, setReschedulingApptId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('11:00 AM');

  const loadAppointments = () => {
    const existing = localStorage.getItem('mithra_appointments');
    if (existing) {
      setAppointments(JSON.parse(existing));
    } else {
      // Seed initial dummy appointments so the screen doesn't look empty and boring
      const dummyAppts: Appointment[] = [
        {
          id: 'MITHRA-4052',
          patientName: 'Jane Peterson',
          email: 'jane.p@gmail.com',
          phone: '091234 56789',
          dentistId: 'dr-koz-uron',
          service: 'Teeth Whitening',
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
          time: '11:00 AM',
          notes: 'Wants to whitening before she gets married this weekend.',
          status: 'Confirmed',
          createdAt: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: 'MITHRA-8349',
          patientName: 'Master Harold',
          email: 'family@harold.net',
          phone: '099876 54321',
          dentistId: 'dr-daulo-sh',
          service: 'Pediatric Dentistry',
          date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
          time: '02:30 PM',
          notes: 'Child’s first orthodontic monitoring checkup.',
          status: 'Pending',
          createdAt: new Date(Date.now() - 7200000).toISOString()
        }
      ];
      localStorage.setItem('mithra_appointments', JSON.stringify(dummyAppts));
      setAppointments(dummyAppts);
    }
  };

  useEffect(() => {
    loadAppointments();
    
    // Also load clinic KPIs from storage if present
    const satisfaction = localStorage.getItem('mithra_kpi_satisfaction');
    if (satisfaction) setPatientSatisfaction(parseFloat(satisfaction));
    const approved = localStorage.getItem('mithra_kpi_approved');
    if (approved) setApprovedStats(parseFloat(approved));

  }, [bookingTriggerCounter]);

  const handleStatusChange = (id: string, newStatus: 'Confirmed' | 'Cancelled') => {
    const updated = appointments.map((appt) => {
      if (appt.id === id) {
        return { ...appt, status: newStatus };
      }
      return appt;
    });

    setAppointments(updated);
    localStorage.setItem('mithra_appointments', JSON.stringify(updated));
    if (onUpdateCount) onUpdateCount();
  };

  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reschedulingApptId || !newDate) return;

    const updated = appointments.map((appt) => {
      if (appt.id === reschedulingApptId) {
        return { ...appt, date: newDate, time: newTime, status: 'Pending' as const };
      }
      return appt;
    });

    setAppointments(updated);
    localStorage.setItem('mithra_appointments', JSON.stringify(updated));
    setReschedulingApptId(null);
    if (onUpdateCount) onUpdateCount();
  };

  const handleDeleteBooking = (id: string) => {
    if (!confirm('Are you certain you wish to purge this booking coordinate from the database permanently?')) {
      return;
    }

    const updated = appointments.filter((appt) => appt.id !== id);
    setAppointments(updated);
    localStorage.setItem('mithra_appointments', JSON.stringify(updated));
    if (onUpdateCount) onUpdateCount();
  };

  const saveKPIChange = () => {
    localStorage.setItem('mithra_kpi_satisfaction', patientSatisfaction.toString());
    localStorage.setItem('mithra_kpi_approved', approvedStats.toString());
    setIsEditingKPI(false);
    
    // Broadcast updates
    if (onUpdateCount) onUpdateCount();
  };

  // Compute stats helper
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length;
  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const cancelledCount = appointments.filter(a => a.status === 'Cancelled').length;

  const filteredAppts = appointments.filter((appt) => {
    const matchStatus = filterStatus === 'All' || appt.status === filterStatus;
    const matchDentist = filterDentist === 'All' || appt.dentistId === filterDentist;
    return matchStatus && matchDentist;
  });

  return (
    <section className="py-12 bg-gray-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-200/55 px-3 py-1 rounded-full">
              Clinic Operations Controller
            </span>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mt-2">
              Clinician Administration Console
            </h2>
          </div>

          {/* Quick Clear Seed Database helpers */}
          <button
            id="admin-btn-reset-db"
            onClick={() => {
              if (confirm('Verify: Reset to initial sample clinic data slots? This overrides current logs.')) {
                localStorage.removeItem('mithra_appointments');
                loadAppointments();
                if (onUpdateCount) onUpdateCount();
              }
            }}
            className="text-[11px] bg-amber-500/15 text-amber-700 hover:bg-amber-500 hover:text-white px-3.5 py-2 rounded-xl transition-all cursor-pointer font-bold focus:outline-none"
          >
            🔄 Reset Coordinates Seed
          </button>
        </div>

        {/* ================= COLUMN STYLING 1: CLINICAL KPI METRICS PANEL ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          
          <div className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm flex items-center gap-4">
            <span className="w-12 h-12 rounded-xl bg-[#F2A668]/10 text-brand flex items-center justify-center">
              <ClipboardList className="w-6 h-6" />
            </span>
            <div>
              <span className="text-[10px] font-bold text-gray-400 block uppercase">Booked Count</span>
              <p className="text-2xl font-bold font-serif text-gray-900 mt-1">{appointments.length}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm flex items-center gap-4">
            <span className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </span>
            <div>
              <span className="text-[10px] font-bold text-gray-400 block uppercase">Confirmed Seats</span>
              <p className="text-2xl font-bold font-serif text-emerald-600 mt-1">{confirmedCount}</p>
            </div>
          </div>

          {/* Calibrate stats: Approved Statistics */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6" />
              </span>
              <div className="flex-1">
                <span className="text-[10px] font-bold text-gray-400 block uppercase">Approved Statistics</span>
                {isEditingKPI ? (
                  <input
                    id="kpi-input-apv"
                    type="number"
                    step="1"
                    min="1"
                    max="1000"
                    value={approvedStats}
                    onChange={(e) => setApprovedStats(parseFloat(e.target.value) || 0)}
                    className="w-full text-sm font-semibold border rounded px-1.5 mt-1 focus:outline-none"
                  />
                ) : (
                  <p className="text-2xl font-bold font-serif text-blue-600 mt-1">
                    &gt;{approvedStats}%
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Calibrate stats: Patient Satisfaction */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center flex-shrink-0">
                <Smile className="w-6 h-6" />
              </span>
              <div className="flex-1">
                <span className="text-[10px] font-bold text-gray-400 block uppercase">Patient Satisfaction</span>
                {isEditingKPI ? (
                  <input
                    id="kpi-input-sat"
                    type="number"
                    step="0.1"
                    min="1"
                    max="100"
                    value={patientSatisfaction}
                    onChange={(e) => setPatientSatisfaction(parseFloat(e.target.value) || 0)}
                    className="w-full text-sm font-semibold border rounded px-1.5 mt-1 focus:outline-none"
                  />
                ) : (
                  <p className="text-2xl font-bold font-serif text-purple-600 mt-1">
                    {patientSatisfaction}%
                  </p>
                )}
              </div>
            </div>

            {/* Edit / Save actions trigger */}
            <div className="flex justify-end mt-2">
              {isEditingKPI ? (
                <button
                  id="btn-save-kpi"
                  onClick={saveKPIChange}
                  className="text-[10px] text-emerald-600 hover:text-emerald-800 font-bold flex items-center gap-1 focus:outline-none cursor-pointer"
                >
                  <Save className="w-3 h-3" /> Save KPIs
                </button>
              ) : (
                <button
                  id="btn-edit-kpi"
                  onClick={() => setIsEditingKPI(true)}
                  className="text-[10px] text-gray-400 hover:text-brand font-bold flex items-center gap-1 focus:outline-none cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" /> Calibrate Stats
                </button>
              )}
            </div>
          </div>

        </div>

        {/* ================= FILTER LINE ================= */}
        <div className="bg-white border border-gray-250 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-400">
            <ListFilter className="w-4 h-4 text-brand" />
            <span>Operational Queries Filter</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-500">Status:</span>
              <select
                id="filter-select-status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {/* Doctor Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-500">Doctor:</span>
              <select
                id="filter-select-doc"
                value={filterDentist}
                onChange={(e) => setFilterDentist(e.target.value)}
                className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              >
                <option value="All">All Specialists</option>
                {DENTISTS.map(d => (
                  <option key={d.id} value={d.id}>{d.name.split(' ')[1]}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* ================= TABLE LIST ================= */}
        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider border-b border-gray-200">
                  <th className="py-4 px-6">ID & Patient Coordinates</th>
                  <th className="py-4 px-6">Treatment Specialty</th>
                  <th className="py-4 px-6">Rostered Specialist</th>
                  <th className="py-4 px-6">Treatment Date & Timing</th>
                  <th className="py-4 px-6">Remarks / Note</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Interactive Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 text-sm">
                {filteredAppts.length > 0 ? (
                  filteredAppts.map((appt) => {
                    const assignedDoc = DENTISTS.find(d => d.id === appt.dentistId);
                    
                    return (
                      <tr key={appt.id} className="hover:bg-gray-50/50 transition-colors">
                        
                        {/* coordinates */}
                        <td className="py-4 px-6">
                          <span className="font-mono text-xs font-bold text-gray-400 block">{appt.id}</span>
                          <span className="font-bold text-gray-900 block mt-0.5">{appt.patientName}</span>
                          <span className="text-xs text-gray-500 block">{appt.email}</span>
                          <span className="text-xs text-[#E08A44] font-medium block">{appt.phone}</span>
                        </td>

                        {/* treatment */}
                        <td className="py-4 px-6 font-serif font-bold text-gray-800">
                          {appt.service}
                        </td>

                        {/* specialist */}
                        <td className="py-4 px-6">
                          <span className="font-semibold text-gray-800 text-xs block">{assignedDoc?.name || 'Assigned Nurse'}</span>
                          <span className="text-[10px] text-gray-400 block">{assignedDoc?.role.split(' ')[0] || 'OPD Staff'}</span>
                        </td>

                        {/* DateTiming */}
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className="font-bold text-gray-800 text-xs block">{appt.date}</span>
                          <span className="text-[#E08A44] text-xs font-semibold block mt-0.5">{appt.time}</span>
                        </td>

                        {/* Remarks */}
                        <td className="py-4 px-6 max-w-xs">
                          <span className="text-xs text-gray-600 line-clamp-2 italic">
                            {appt.notes ? `"${appt.notes}"` : '—'}
                          </span>
                        </td>

                        {/* Status badges */}
                        <td className="py-4 px-6">
                          <span className={`text-[10px] font-bold uppercase py-1 px-3 rounded-full ${
                            appt.status === 'Confirmed' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : appt.status === 'Cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {appt.status}
                          </span>
                        </td>

                        {/* Triggers */}
                        <td className="py-4 px-6 text-right space-y-1 whitespace-nowrap">
                          
                          <div className="flex flex-col sm:flex-row gap-1 justify-end">
                            {appt.status === 'Pending' && (
                              <button
                                id={`action-confirm-${appt.id}`}
                                onClick={() => handleStatusChange(appt.id, 'Confirmed')}
                                className="bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-700 text-[10px] uppercase font-bold py-1.5 px-2.5 rounded-lg border border-transparent hover:scale-103 transition-all cursor-pointer focus:outline-none"
                              >
                                Confirm
                              </button>
                            )}

                            {appt.status !== 'Cancelled' && (
                              <button
                                id={`action-cancel-${appt.id}`}
                                onClick={() => handleStatusChange(appt.id, 'Cancelled')}
                                className="bg-red-500/10 hover:bg-red-50 hover:text-red-700 text-red-600 text-[10px] uppercase font-bold py-1.5 px-2.5 rounded-lg border border-transparent hover:scale-103 transition-all cursor-pointer focus:outline-none"
                              >
                                Cancel Status
                              </button>
                            )}

                            <button
                              id={`action-resched-${appt.id}`}
                              onClick={() => {
                                setReschedulingApptId(appt.id);
                                setNewDate(appt.date);
                                setNewTime(appt.time);
                              }}
                              className="bg-blue-500/10 hover:bg-blue-50 hover:text-blue-700 text-blue-600 text-[10px] uppercase font-bold py-1.5 px-2.5 rounded-lg border border-transparent hover:scale-103 transition-all cursor-pointer focus:outline-none"
                            >
                              Shift Time
                            </button>

                            <button
                              id={`action-delete-${appt.id}`}
                              onClick={() => handleDeleteBooking(appt.id)}
                              className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer focus:outline-none"
                              title="Delete completely"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-gray-400 font-medium">
                      No matching records found. Reset clinical coordinates if empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Description modal for shifting time */}
        {reschedulingApptId && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form 
              onSubmit={handleRescheduleSubmit}
              className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-150 w-full max-w-sm overflow-hidden text-left"
            >
              <h4 className="font-serif text-lg font-bold text-gray-900 mb-2">Shift Appointment timing</h4>
              <p className="text-xs text-gray-500 mb-6">Select secondary date & clinic hours for booking ID: <strong className="font-mono text-brand font-bold">{reschedulingApptId}</strong></p>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">New Date Line</label>
                  <input
                    id="resched-input-date"
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full text-sm border rounded-xl py-2 px-3 bg-white text-gray-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">Preferred Time Hours</label>
                  <select
                    id="resched-select-time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full text-sm border rounded-xl py-2 px-3 bg-white text-gray-800 focus:outline-none"
                  >
                    {['10:00 AM', '11:00 AM', '12:00 PM', '01:30 PM', '02:30 PM', '03:30 PM', '05:00 PM', '06:00 PM', '07:00 PM'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  id="resched-btn-cancel"
                  type="button"
                  onClick={() => setReschedulingApptId(null)}
                  className="flex-1 border text-xs font-bold uppercase tracking-wider py-3 rounded-xl text-gray-500 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="resched-btn-save"
                  type="submit"
                  className="flex-1 bg-brand text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl cursor-pointer"
                >
                  Confirm Shift
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </section>
  );
}
