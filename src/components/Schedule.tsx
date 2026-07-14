import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, MapPin, User, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CLASS_SCHEDULE } from '../data';
import { ClassScheduleItem } from '../types';

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [selectedType, setSelectedType] = useState<'All' | 'Strength' | 'Cardio' | 'Mind & Body' | 'CrossFit' | 'Group Fitness'>('All');
  
  // Slot reservation modal states
  const [reservedSlot, setReservedSlot] = useState<ClassScheduleItem | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[] = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  const types = ['All', 'Strength', 'Cardio', 'Mind & Body', 'CrossFit', 'Group Fitness'] as const;

  const filteredSchedule = CLASS_SCHEDULE.filter((item) => {
    const matchesDay = item.day === selectedDay;
    const matchesType = selectedType === 'All' || item.type === selectedType;
    return matchesDay && matchesType;
  }).sort((a, b) => {
    // Basic chronological sort based on time hours
    return a.time.localeCompare(b.time);
  });

  const handleReserveSlot = (item: ClassScheduleItem) => {
    setReservedSlot(item);
    setIsSuccess(false);
  };

  const confirmReservation = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setReservedSlot(null);
      setIsSuccess(false);
    }, 2000);
  };

  return (
    <section id="schedule" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-red">Training Timetable</span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white mt-1.5 mb-4">
            WEEKLY CLASS <span className="text-brand-red">SCHEDULE</span>
          </h2>
          <p className="text-sm text-gray-400">
            Choose your battle. Filter by discipline and day of the week. Apex Elite and VIP members have unrestricted bookings.
          </p>
        </div>

        {/* Day Selectors */}
        <div className="flex overflow-x-auto gap-2.5 pb-4 mb-8 scrollbar-thin border-b border-white/5 scrollbar-thumb-brand-red">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`shrink-0 px-5 py-3 text-xs uppercase font-bold tracking-wider rounded-lg border transition-all cursor-pointer ${
                selectedDay === day
                  ? 'bg-brand-red border-brand-red text-white font-extrabold shadow-lg shadow-brand-red/15'
                  : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/15 hover:text-white'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Type Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-10 justify-start md:justify-center">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest rounded-full border transition-all cursor-pointer ${
                selectedType === t
                  ? 'bg-white border-white text-black font-extrabold'
                  : 'bg-transparent border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Schedule List Content */}
        <div className="space-y-4 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredSchedule.length > 0 ? (
              <motion.div
                key={`${selectedDay}-${selectedType}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {filteredSchedule.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 bg-white/3 border border-white/5 rounded-xl hover:border-brand-red/20 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden group"
                  >
                    {/* Class Type highlight sidebar indicator */}
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Time & Title info */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8 flex-1">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/5 shrink-0">
                        <Clock className="w-4 h-4 text-brand-red" />
                        <span className="text-xs font-mono font-bold text-gray-200">{item.time}</span>
                      </div>

                      <div className="text-left">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-brand-red font-semibold">
                          {item.type} • {item.durationMinutes} MIN
                        </span>
                        <h4 className="font-display text-lg font-extrabold uppercase text-white mt-0.5 group-hover:text-brand-red transition-colors">
                          {item.className}
                        </h4>
                      </div>
                    </div>

                    {/* Meta specifics: Coach & Location */}
                    <div className="flex flex-wrap gap-4 md:gap-8 text-left shrink-0">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <User className="w-4 h-4 text-gray-500" />
                        <span>Coach: <span className="font-semibold text-white">{item.trainerName}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>Room: <span className="font-semibold text-white">{item.room}</span></span>
                      </div>
                    </div>

                    {/* Reservation CTA button */}
                    <div className="shrink-0 w-full md:w-auto">
                      <button
                        id={`reserve-class-${item.id}`}
                        onClick={() => handleReserveSlot(item)}
                        className="w-full md:w-auto px-5 py-2.5 bg-white/5 hover:bg-brand-red hover:text-white border border-white/10 hover:border-brand-red text-xs font-bold uppercase tracking-wider text-white rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Reserve Seat
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              /* No schedules fallback */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-12 text-center bg-white/2 border border-dashed border-white/10 rounded-2xl"
              >
                <AlertCircle className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">No Classes Scheduled</h4>
                <p className="text-xs text-gray-400 mt-1">There are no classes matching the specified criteria for this day.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Slot booking overlay modal */}
        <AnimatePresence>
          {reservedSlot && (
            <div id="booking-slot-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-sm rounded-xl overflow-hidden glassmorphism shadow-2xl p-6 border border-white/10"
              >
                {!isSuccess ? (
                  <div className="text-left">
                    <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-2">
                      Confirm Reservation
                    </h4>
                    <p className="text-xs text-gray-400 mb-4">
                      Would you like to reserve a seat for the following session?
                    </p>

                    <div className="p-4 bg-white/5 rounded-lg mb-6 space-y-2.5">
                      <div className="text-xs text-gray-300">
                        <span className="block text-[9px] uppercase tracking-wider text-gray-500">Class Session</span>
                        <span className="font-semibold text-white uppercase">{reservedSlot.className}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-gray-500">Scheduled Time</span>
                          <span className="font-semibold text-white">{reservedSlot.time}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-gray-500">Day Scheduled</span>
                          <span className="font-semibold text-brand-red">{reservedSlot.day}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-300">
                        <span className="block text-[9px] uppercase tracking-wider text-gray-500">Assigned Coach</span>
                        <span className="font-semibold text-white">{reservedSlot.trainerName}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setReservedSlot(null)}
                        className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold uppercase transition-all"
                      >
                        Cancel
                      </button>
                      <button
                        id="confirm-booking-btn"
                        onClick={confirmReservation}
                        className="flex-1 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-lg text-xs font-bold uppercase transition-all shadow-lg shadow-brand-red/10 cursor-pointer"
                      >
                        Confirm Seat
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4 animate-bounce" />
                    <h4 className="font-display text-base font-bold uppercase text-white mb-1">
                      Seat Reserved Successfully!
                    </h4>
                    <p className="text-xs text-gray-400">
                      Reservation confirmed. Present your member token at {reservedSlot.room} 10 minutes prior to session.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
