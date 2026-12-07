import React, { useState, useMemo } from 'react';
import { BookingRequest, MaintenanceTicket } from '../types';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Home,
  Wrench,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Plus,
  Filter,
  CalendarDays,
  List,
  Sparkles,
  MapPin,
  User,
  ArrowRight,
  ShieldAlert,
  Phone,
  CalendarCheck,
  Zap,
} from 'lucide-react';

export interface CalendarEvent {
  id: string;
  type: 'move_in' | 'lease_end' | 'maintenance_deadline';
  dateStr: string; // YYYY-MM-DD
  title: string;
  subtitle: string;
  propertyTitle?: string;
  propertyId?: string;
  status: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  category?: string;
  technician?: string;
  technicianNotes?: string;
  roomNo?: string;
  headcount?: number;
  durationMonths?: number;
  originalBooking?: BookingRequest;
  originalTicket?: MaintenanceTicket;
}

interface BookingsCalendarProps {
  bookings: BookingRequest[];
  maintenanceTickets: MaintenanceTicket[];
  onOpenMaintenanceModal: (propertyId?: string, propertyTitle?: string) => void;
  onOpenAgreementModal: (booking: BookingRequest) => void;
  onSelectBookingCard?: (bookingId: string) => void;
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Helper to format Date to YYYY-MM-DD
function formatDateToKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Calculate target maintenance deadline from creation and priority
function computeMaintenanceDeadline(ticket: MaintenanceTicket): Date {
  const created = new Date(ticket.createdAt);
  const deadline = new Date(created);
  switch (ticket.priority) {
    case 'urgent':
      deadline.setHours(deadline.getHours() + 24);
      break;
    case 'high':
      deadline.setHours(deadline.getHours() + 48);
      break;
    case 'medium':
      deadline.setDate(deadline.getDate() + 4);
      break;
    case 'low':
    default:
      deadline.setDate(deadline.getDate() + 7);
      break;
  }
  return deadline;
}

export const BookingsCalendar: React.FC<BookingsCalendarProps> = ({
  bookings,
  maintenanceTickets,
  onOpenMaintenanceModal,
  onOpenAgreementModal,
  onSelectBookingCard,
}) => {
  // Current view reference (defaults to current date or active booking month)
  const today = useMemo(() => new Date(), []);
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => formatDateToKey(today));
  const [filterType, setFilterType] = useState<'all' | 'move_in' | 'maintenance'>('all');
  const [viewMode, setViewMode] = useState<'calendar' | 'agenda'>('calendar');

  // Convert bookings and tickets into unified CalendarEvents
  const allEvents = useMemo<CalendarEvent[]>(() => {
    const list: CalendarEvent[] = [];

    // 1. Move-in events from bookings
    bookings.forEach((bk) => {
      if (!bk.moveInDate) return;
      const moveInDateObj = new Date(bk.moveInDate);
      const moveInStr = formatDateToKey(moveInDateObj);

      list.push({
        id: `movein_${bk.id}`,
        type: 'move_in',
        dateStr: moveInStr,
        title: `Move-in: ${bk.propertyTitle || 'Property'}`,
        subtitle: `${bk.durationMonths} months stay · ${bk.headcount} ${bk.headcount === 1 ? 'resident' : 'residents'}`,
        propertyTitle: bk.propertyTitle,
        propertyId: bk.propertyId,
        status: bk.status,
        headcount: bk.headcount,
        durationMonths: bk.durationMonths,
        originalBooking: bk,
      });

      // 2. Lease completion / renewal milestone if accepted or completed
      if (bk.status === 'accepted' || bk.status === 'completed_stay') {
        const leaseEndDate = new Date(moveInDateObj);
        leaseEndDate.setMonth(leaseEndDate.getMonth() + (bk.durationMonths || 1));
        list.push({
          id: `leaseend_${bk.id}`,
          type: 'lease_end',
          dateStr: formatDateToKey(leaseEndDate),
          title: `Lease Term End: ${bk.propertyTitle || 'Property'}`,
          subtitle: `Scheduled tenancy conclusion / renewal check`,
          propertyTitle: bk.propertyTitle,
          propertyId: bk.propertyId,
          status: bk.status,
          durationMonths: bk.durationMonths,
          originalBooking: bk,
        });
      }
    });

    // 3. Maintenance deadlines from tickets
    maintenanceTickets.forEach((tk) => {
      const deadlineDate = computeMaintenanceDeadline(tk);
      const deadlineStr = formatDateToKey(deadlineDate);

      list.push({
        id: `maint_${tk.id}`,
        type: 'maintenance_deadline',
        dateStr: deadlineStr,
        title: `Maintenance: ${tk.title}`,
        subtitle: `${tk.category} · Priority: ${tk.priority} · Room: ${tk.roomNo}`,
        propertyTitle: tk.propertyTitle,
        propertyId: tk.propertyId,
        status: tk.status,
        priority: tk.priority,
        category: tk.category,
        technician: tk.assignedTechnician,
        technicianNotes: tk.resolutionNotes,
        roomNo: tk.roomNo,
        originalTicket: tk,
      });
    });

    // Sort chronologically
    list.sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    return list;
  }, [bookings, maintenanceTickets]);

  // Filtered events
  const filteredEvents = useMemo(() => {
    if (filterType === 'move_in') {
      return allEvents.filter((e) => e.type === 'move_in' || e.type === 'lease_end');
    }
    if (filterType === 'maintenance') {
      return allEvents.filter((e) => e.type === 'maintenance_deadline');
    }
    return allEvents;
  }, [allEvents, filterType]);

  // Map of events keyed by date string (YYYY-MM-DD)
  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    filteredEvents.forEach((evt) => {
      const existing = map.get(evt.dateStr) || [];
      existing.push(evt);
      map.set(evt.dateStr, existing);
    });
    return map;
  }, [filteredEvents]);

  // Calendar Month Grid Math
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startingDayOfWeek = firstDayOfMonth.getDay(); // 0 (Sun) to 6 (Sat)
    const totalMonthDays = lastDayOfMonth.getDate();

    const days: {
      date: Date;
      dateStr: string;
      isCurrentMonth: boolean;
      isToday: boolean;
      events: CalendarEvent[];
    }[] = [];

    const todayStr = formatDateToKey(today);

    // Previous month padding days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthLastDay - i);
      const str = formatDateToKey(d);
      days.push({
        date: d,
        dateStr: str,
        isCurrentMonth: false,
        isToday: str === todayStr,
        events: eventsByDate.get(str) || [],
      });
    }

    // Current month days
    for (let day = 1; day <= totalMonthDays; day++) {
      const d = new Date(year, month, day);
      const str = formatDateToKey(d);
      days.push({
        date: d,
        dateStr: str,
        isCurrentMonth: true,
        isToday: str === todayStr,
        events: eventsByDate.get(str) || [],
      });
    }

    // Next month padding days to complete 35 or 42 cells (exact 7-column grid)
    const remainingCells = 7 - (days.length % 7);
    if (remainingCells < 7) {
      for (let day = 1; day <= remainingCells; day++) {
        const d = new Date(year, month + 1, day);
        const str = formatDateToKey(d);
        days.push({
          date: d,
          dateStr: str,
          isCurrentMonth: false,
          isToday: str === todayStr,
          events: eventsByDate.get(str) || [],
        });
      }
    }

    return days;
  }, [currentDate, eventsByDate, today]);

  // Selected date events
  const selectedDateEvents = useMemo(() => {
    return eventsByDate.get(selectedDateStr) || [];
  }, [eventsByDate, selectedDateStr]);

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleJumpToToday = () => {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDateStr(formatDateToKey(now));
  };

  // Month stats for high-level insight
  const monthStats = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    let moveInCount = 0;
    let maintCount = 0;

    allEvents.forEach((e) => {
      const parts = e.dateStr.split('-');
      const eYear = parseInt(parts[0], 10);
      const eMonth = parseInt(parts[1], 10) - 1;
      if (eYear === year && eMonth === month) {
        if (e.type === 'move_in') moveInCount++;
        if (e.type === 'maintenance_deadline') maintCount++;
      }
    });

    return { moveInCount, maintCount };
  }, [allEvents, currentDate]);

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  // Selected date human readable string
  const selectedDateFormatted = useMemo(() => {
    const parts = selectedDateStr.split('-');
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      return d.toLocaleDateString('default', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
    return selectedDateStr;
  }, [selectedDateStr]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-6">
      {/* Header with Title, Month Navigation & View Switches */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/60 shadow-2xs">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Move-in & Maintenance Schedule
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Interactive calendar tracking tenancy move-ins, lease renewals, and resolution deadlines.
              </p>
            </div>
          </div>
        </div>

        {/* View Mode & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented Filter Buttons */}
          <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/90 rounded-2xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/60 shadow-2xs">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                filterType === 'all'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All Events ({allEvents.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterType('move_in')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                filterType === 'move_in'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-blue-500" />
              Move-ins
            </button>
            <button
              type="button"
              onClick={() => setFilterType('maintenance')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                filterType === 'maintenance'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Wrench className="w-3.5 h-3.5 text-amber-500" />
              Deadlines
            </button>
          </div>

          {/* Segmented View Mode Switch (Calendar vs Agenda) */}
          <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/90 rounded-2xl text-xs font-bold border border-slate-200/80 dark:border-slate-700/60 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                viewMode === 'calendar'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Calendar Grid View"
              aria-label="Calendar Grid View"
            >
              <CalendarDays className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('agenda')}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                viewMode === 'agenda'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Timeline Agenda View"
              aria-label="Timeline Agenda View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Month Navigator & Summary Stats Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Month Navigator */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
            title="Previous Month"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white min-w-40 text-center tracking-tight">
            {monthName}
          </span>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition cursor-pointer"
            title="Next Month"
            aria-label="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleJumpToToday}
            className="ml-2 px-3 py-1.5 text-xs font-bold rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/70 transition cursor-pointer flex items-center gap-1.5"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Today
          </button>
        </div>

        {/* Legend & Month Summary Info */}
        <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700/60">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-blue-200 dark:ring-blue-900 inline-block" />
            <span>Move-ins ({monthStats.moveInCount})</span>
          </div>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-amber-200 dark:ring-amber-900 inline-block" />
            <span>Deadlines ({monthStats.maintCount})</span>
          </div>
        </div>
      </div>

      {viewMode === 'calendar' ? (
        /* CALENDAR GRID VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Grid (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-2.5">
            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {DAYS_OF_WEEK.map((day, idx) => (
                <div
                  key={day}
                  className={`py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg ${
                    idx === 0 || idx === 6
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Cells */}
            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((cell) => {
                const isSelected = cell.dateStr === selectedDateStr;
                const hasMoveIn = cell.events.some((e) => e.type === 'move_in' || e.type === 'lease_end');
                const hasMaint = cell.events.some((e) => e.type === 'maintenance_deadline');

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    onClick={() => setSelectedDateStr(cell.dateStr)}
                    className={`min-h-24 sm:min-h-28 p-2 rounded-2xl text-left border transition-all duration-150 flex flex-col justify-between group relative cursor-pointer ${
                      isSelected
                        ? 'border-blue-500 dark:border-blue-400 bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-blue-500/20 shadow-xs'
                        : cell.isCurrentMonth
                        ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-blue-300 dark:hover:border-slate-700 hover:shadow-2xs'
                        : 'border-slate-100 dark:border-slate-800/40 bg-slate-50/40 dark:bg-slate-900/30 text-slate-400 dark:text-slate-600 opacity-60 hover:opacity-100'
                    }`}
                  >
                    {/* Top Row: Date Number & Today Indicator */}
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full transition-transform group-hover:scale-105 ${
                          cell.isToday
                            ? 'bg-blue-600 text-white shadow-xs font-black'
                            : isSelected
                            ? 'text-blue-600 dark:text-blue-400 font-black'
                            : cell.isCurrentMonth
                            ? 'text-slate-800 dark:text-slate-200'
                            : 'text-slate-400 dark:text-slate-600'
                        }`}
                      >
                        {cell.date.getDate()}
                      </span>

                      {/* Event Count Badge */}
                      {cell.events.length > 0 && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {cell.events.length}
                        </span>
                      )}
                    </div>

                    {/* Middle: Visual Event Bars / Tags */}
                    <div className="w-full space-y-1 mt-1.5 flex-1">
                      {cell.events.slice(0, 2).map((ev) => {
                        const isMoveIn = ev.type === 'move_in' || ev.type === 'lease_end';
                        return (
                          <div
                            key={ev.id}
                            className={`w-full px-1.5 py-1 rounded-lg text-[10px] font-bold truncate flex items-center gap-1 transition-colors ${
                              isMoveIn
                                ? 'bg-blue-100/90 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 border border-blue-200/60 dark:border-blue-800/60'
                                : 'bg-amber-100/90 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-200/60 dark:border-amber-800/60'
                            }`}
                            title={`${ev.title} (${ev.subtitle})`}
                          >
                            {isMoveIn ? (
                              <Home className="w-2.5 h-2.5 shrink-0 text-blue-600 dark:text-blue-300" />
                            ) : (
                              <Wrench className="w-2.5 h-2.5 shrink-0 text-amber-600 dark:text-amber-300" />
                            )}
                            <span className="truncate">
                              {ev.title.includes(':') ? ev.title.split(':')[1].trim() : ev.title}
                            </span>
                          </div>
                        );
                      })}

                      {cell.events.length > 2 && (
                        <div className="text-[9px] text-slate-500 dark:text-slate-400 font-extrabold px-1">
                          +{cell.events.length - 2} more
                        </div>
                      )}
                    </div>

                    {/* Bottom Indicator Dots */}
                    <div className="flex items-center gap-1 mt-1 pt-1 border-t border-slate-100 dark:border-slate-800/60 w-full">
                      {hasMoveIn && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      )}
                      {hasMaint && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      )}
                      {!hasMoveIn && !hasMaint && (
                        <span className="text-[9px] text-slate-400/60 dark:text-slate-600">Free</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side Inspection Panel for Selected Date (Fixed Contrast & Styling) */}
          <div className="bg-slate-50 dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 space-y-5 flex flex-col justify-between shadow-2xs">
            <div className="space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-700/80">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-0.5">
                    Day Schedule
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                    {selectedDateFormatted}
                  </h3>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-2xs">
                  {selectedDateEvents.length} {selectedDateEvents.length === 1 ? 'event' : 'events'}
                </span>
              </div>

              {selectedDateEvents.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 shadow-xs border border-slate-200 dark:border-slate-700">
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    No scheduled items on this day
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                    Select a date marked with event bars to inspect move-in arrangements or maintenance deadlines.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenMaintenanceModal()}
                      className="px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-orange-500" />
                      Report New Issue
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 max-h-115 overflow-y-auto pr-1">
                  {selectedDateEvents.map((evt) => {
                    const isMoveIn = evt.type === 'move_in';
                    const isLeaseEnd = evt.type === 'lease_end';

                    return (
                      <div
                        key={evt.id}
                        className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-xs space-y-3 transition hover:border-slate-300 dark:hover:border-slate-600"
                      >
                        {/* Event Title & Type Badge */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`p-2 rounded-xl shrink-0 ${
                                isMoveIn
                                  ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300'
                                  : isLeaseEnd
                                  ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300'
                                  : 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {isMoveIn ? (
                                <Home className="w-4 h-4" />
                              ) : isLeaseEnd ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <Wrench className="w-4 h-4" />
                              )}
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                                {evt.title}
                              </h4>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {evt.subtitle}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Extra Details / Technician Notes */}
                        {evt.type === 'maintenance_deadline' && (
                          <div className="bg-amber-50/80 dark:bg-amber-950/40 rounded-xl p-3 text-xs space-y-2 border border-amber-100 dark:border-amber-900/50">
                            <div className="flex items-center justify-between text-amber-900 dark:text-amber-300 font-bold">
                              <span>Priority: {evt.priority?.toUpperCase()}</span>
                              <span className="capitalize">{evt.status.replace('_', ' ')}</span>
                            </div>
                            {evt.technician && (
                              <p className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                                <span><strong className="text-slate-900 dark:text-white">Technician:</strong> {evt.technician}</span>
                              </p>
                            )}
                            {evt.technicianNotes && (
                              <p className="text-slate-600 dark:text-slate-400 italic bg-white/60 dark:bg-slate-900/60 p-2 rounded-lg border border-amber-200/40 dark:border-amber-900/40">
                                "{evt.technicianNotes}"
                              </p>
                            )}
                          </div>
                        )}

                        {evt.type === 'move_in' && evt.originalBooking && (
                          <div className="bg-blue-50/80 dark:bg-blue-950/40 rounded-xl p-3 text-xs space-y-2 border border-blue-100 dark:border-blue-900/50">
                            <div className="flex items-center justify-between text-blue-900 dark:text-blue-300 font-bold">
                              <span>Status: {evt.status.replace('_', ' ').toUpperCase()}</span>
                              <span>{evt.durationMonths} Months Duration</span>
                            </div>
                            {evt.originalBooking.status === 'accepted' && (
                              <div className="pt-1 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onOpenAgreementModal(evt.originalBooking!)}
                                  className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                                >
                                  <FileText className="w-3.5 h-3.5 text-blue-600" />
                                  View Agreement & Checklist
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Interactive Action Button */}
                        <div className="pt-1 flex items-center justify-end">
                          {evt.type === 'maintenance_deadline' ? (
                            <button
                              type="button"
                              onClick={() => onOpenMaintenanceModal(evt.propertyId, evt.propertyTitle)}
                              className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              Open Ticket Details
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            onSelectBookingCard && evt.originalBooking && (
                              <button
                                type="button"
                                onClick={() => onSelectBookingCard(evt.originalBooking!.id)}
                                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                View Booking Card
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Action Footer */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700/80 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Need on-site assistance?
              </span>
              <button
                type="button"
                onClick={() => onOpenMaintenanceModal()}
                className="px-3 py-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60 hover:bg-orange-100 dark:hover:bg-orange-900/80 border border-orange-200/80 dark:border-orange-900/60 rounded-xl transition cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Maintenance
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* TIMELINE / AGENDA VIEW */
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Upcoming Milestones ({filteredEvents.length} scheduled items)</span>
            <span>Ordered chronologically</span>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="p-10 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <Clock className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                No events found matching this filter
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Switch filters to "All Events" to view all tenancy milestones.
              </p>
            </div>
          ) : (
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 space-y-6 py-2">
              {filteredEvents.map((ev) => {
                const isMoveIn = ev.type === 'move_in';
                const isLeaseEnd = ev.type === 'lease_end';

                return (
                  <div key={ev.id} className="relative pl-7 group">
                    {/* Timeline Node Dot */}
                    <div
                      className={`absolute -left-2.25 top-2 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 ${
                        isMoveIn
                          ? 'bg-blue-600 ring-2 ring-blue-100 dark:ring-blue-950'
                          : isLeaseEnd
                          ? 'bg-indigo-600 ring-2 ring-indigo-100 dark:ring-indigo-950'
                          : 'bg-amber-500 ring-2 ring-amber-100 dark:ring-amber-950'
                      }`}
                    />

                    {/* Timeline Item Card */}
                    <div className="bg-slate-50 dark:bg-slate-800/70 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 transition hover:bg-white dark:hover:bg-slate-800 hover:shadow-xs space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">
                            {ev.title}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                              isMoveIn
                                ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300'
                                : isLeaseEnd
                                ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300'
                                : 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            {ev.type.replace('_', ' ')}
                          </span>
                        </div>

                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          {ev.dateStr}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {ev.subtitle}
                      </p>

                      {ev.technician && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                          <span><strong className="text-slate-800 dark:text-slate-200">Technician:</strong> {ev.technician}{ev.technicianNotes ? ` · "${ev.technicianNotes}"` : ''}</span>
                        </p>
                      )}

                      <div className="flex items-center gap-3 pt-1">
                        {isMoveIn && ev.originalBooking && ev.originalBooking.status === 'accepted' && (
                          <button
                            type="button"
                            onClick={() => onOpenAgreementModal(ev.originalBooking!)}
                            className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-blue-600" />
                            Agreement & Checklist
                          </button>
                        )}

                        {ev.type === 'maintenance_deadline' && (
                          <button
                            type="button"
                            onClick={() => onOpenMaintenanceModal(ev.propertyId, ev.propertyTitle)}
                            className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 text-amber-700 dark:text-amber-400 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                          >
                            <Wrench className="w-3.5 h-3.5 text-amber-600" />
                            Manage Ticket
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
