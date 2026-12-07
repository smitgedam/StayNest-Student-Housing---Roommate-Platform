import React, { useState, useEffect } from 'react';
import { BookingRequest, Property, MaintenanceTicket } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  CalendarCheck,
  CalendarDays,
  Star,
  ShieldCheck,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  FileText,
  Wrench,
  Receipt,
  Navigation,
  List,
  Home,
  ArrowRight,
} from 'lucide-react';
import { RentAgreementModal } from '../components/RentAgreementModal';
import { MaintenanceModal } from '../components/MaintenanceModal';
import { ExpenseSplitterModal } from '../components/ExpenseSplitterModal';
import { BookingCardSkeleton } from '../components/ComponentSkeleton';
import { BookingsCalendar } from '../components/BookingsCalendar';

export const MyBookingsPage: React.FC = () => {
  const { token } = useAuth();
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [maintenanceTickets, setMaintenanceTickets] = useState<MaintenanceTicket[]>([]);
  const [loading, setLoading] = useState(true);

  // Tab state: 'calendar' (interactive calendar) vs 'list' (application cards)
  const [activeTab, setActiveTab] = useState<'calendar' | 'list'>('calendar');
  const [highlightedBookingId, setHighlightedBookingId] = useState<string | null>(null);

  // Modals state
  const [showAgreementModal, setShowAgreementModal] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState<Property | null>(null);
  const [maintenanceModalDefault, setMaintenanceModalDefault] = useState<{ id?: string; title?: string }>({});

  // Review state
  const [reviewScoreMap, setReviewScoreMap] = useState<Record<string, number>>({});
  const [reviewTextMap, setReviewTextMap] = useState<Record<string, string>>({});
  const [submittingReviewId, setSubmittingReviewId] = useState<string | null>(null);
  const [reviewMessageMap, setReviewMessageMap] = useState<Record<string, string>>({});

  const fetchBookings = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/bookings/sent', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch {
      // ignore
    }
  };

  const fetchMaintenanceTickets = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/maintenance', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMaintenanceTickets(data);
      }
    } catch {
      // ignore
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    await Promise.all([fetchBookings(), fetchMaintenanceTickets()]);
    setLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, [token]);

  const handleCancelBooking = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/bookings/${id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchBookings();
      }
    } catch {
      // ignore
    }
  };

  const handleCompleteStay = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/bookings/${id}/complete`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchBookings();
      }
    } catch {
      // ignore
    }
  };

  const handleSubmitReview = async (bookingId: string) => {
    if (!token) return;
    const score = reviewScoreMap[bookingId] || 5;
    const text = reviewTextMap[bookingId] || '';

    setSubmittingReviewId(bookingId);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookingRequestId: bookingId,
          score,
          text,
          target: 'property',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setReviewMessageMap({ ...reviewMessageMap, [bookingId]: data.error || 'Failed to submit review' });
      } else {
        setReviewMessageMap({ ...reviewMessageMap, [bookingId]: 'Verified review published!' });
        fetchBookings();
      }
    } catch {
      setReviewMessageMap({ ...reviewMessageMap, [bookingId]: 'Error submitting review' });
    } finally {
      setSubmittingReviewId(null);
    }
  };

  const handleOpenAgreementFromBooking = (bk: BookingRequest) => {
    setSelectedPropertyForModal({
      id: bk.propertyId,
      title: bk.propertyTitle || 'Campus Housing',
      address: (bk as any).propertyAddress || 'Near Campus',
      rentPerMonth: (bk as any).propertyRent || 12000,
      depositAmount: ((bk as any).propertyRent || 12000) * 1.5,
      owner: {
        id: bk.ownerId,
        name: (bk as any).ownerName || 'Property Landlord',
        ratingAvg: 4.5,
        isVerified: true,
      },
    } as any);
    setShowAgreementModal(true);
  };

  const handleOpenMaintenance = (propertyId?: string, propertyTitle?: string) => {
    setMaintenanceModalDefault({ id: propertyId, title: propertyTitle });
    setShowMaintenanceModal(true);
  };

  const handleSelectBookingCard = (bookingId: string) => {
    setActiveTab('list');
    setHighlightedBookingId(bookingId);
    setTimeout(() => {
      const el = document.getElementById(`booking-card-${bookingId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
    setTimeout(() => {
      setHighlightedBookingId(null);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Title & Quick Student Living Tools */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            My bookings & schedules
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1">
            Track your move-in dates, upcoming maintenance deadlines, rental agreements, and verified reviews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowExpenseModal(true)}
            className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900 transition flex items-center gap-1.5 shadow-2xs"
          >
            <Receipt className="w-3.5 h-3.5 text-emerald-600" />
            Split Bills & Rent
          </button>

          <button
            type="button"
            onClick={() => handleOpenMaintenance()}
            className="px-3 py-1.5 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-300 rounded-xl text-xs font-bold hover:bg-orange-100 dark:hover:bg-orange-900 transition flex items-center gap-1.5 shadow-2xs"
          >
            <Wrench className="w-3.5 h-3.5 text-orange-600" />
            Report Issue
          </button>
        </div>
      </div>

      {/* Main View Segmented Controller */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2">
        <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('calendar')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'calendar'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            Interactive Calendar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('list')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'list'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
            Applications & Stays ({bookings.length})
          </button>
        </div>

        {/* Quick info metadata */}
        <div className="hidden sm:flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{bookings.filter((b) => b.status === 'accepted').length} Active stays</span>
          <span aria-hidden="true">·</span>
          <span>{maintenanceTickets.filter((t) => t.status !== 'resolved' && t.status !== 'closed').length} Pending maintenance</span>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          <BookingCardSkeleton />
          <BookingCardSkeleton />
        </div>
      ) : activeTab === 'calendar' ? (
        /* INTERACTIVE CALENDAR TAB */
        <div className="space-y-6">
          <BookingsCalendar
            bookings={bookings}
            maintenanceTickets={maintenanceTickets}
            onOpenMaintenanceModal={handleOpenMaintenance}
            onOpenAgreementModal={handleOpenAgreementFromBooking}
            onSelectBookingCard={handleSelectBookingCard}
          />

          {/* Quick Active Bookings Strip Below Calendar */}
          {bookings.length > 0 && (
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Home className="w-4 h-4 text-blue-600" />
                  Your Active Tenancies & Applications
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('list')}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  View full application details
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {bookings.map((bk) => (
                  <div
                    key={bk.id}
                    onClick={() => handleSelectBookingCard(bk.id)}
                    className="p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer space-y-1.5 group shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate">
                        {bk.propertyTitle}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          bk.status === 'pending'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : bk.status === 'accepted'
                            ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300'
                            : bk.status === 'completed_stay'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                            : 'bg-red-100 dark:bg-red-950/70 text-red-800 dark:text-red-300'
                        }`}
                      >
                        {bk.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <span>Move-in {new Date(bk.moveInDate).toLocaleDateString()}</span>
                      <span aria-hidden="true">·</span>
                      <span>{bk.durationMonths} Months</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* APPLICATIONS LIST VIEW */
        bookings.length === 0 ? (
          <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 space-y-2">
            <p className="text-sm font-semibold text-gray-700 dark:text-slate-300">No booking requests submitted yet.</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">Browse available properties and send a booking request to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((bk) => (
              <div
                id={`booking-card-${bk.id}`}
                key={bk.id}
                className={`bg-white dark:bg-slate-900 rounded-xl border p-5 shadow-xs space-y-4 transition-all duration-300 ${
                  highlightedBookingId === bk.id
                    ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                    : 'border-gray-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">{bk.propertyTitle}</h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                      Move-in {new Date(bk.moveInDate).toLocaleDateString()} · {bk.durationMonths} months · {bk.headcount} {bk.headcount === 1 ? 'person' : 'people'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        bk.status === 'pending'
                          ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                          : bk.status === 'accepted'
                          ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300'
                          : bk.status === 'completed_stay'
                          ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                          : 'bg-red-100 dark:bg-red-950/70 text-red-800 dark:text-red-300'
                      }`}
                    >
                      {bk.status.replace('_', ' ')}
                    </span>

                    {bk.status === 'pending' && (
                      <button
                        onClick={() => handleCancelBooking(bk.id)}
                        className="px-3 py-1 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-750 rounded-lg text-xs font-semibold"
                      >
                        Cancel request
                      </button>
                    )}

                    {bk.status === 'accepted' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenAgreementFromBooking(bk)}
                          className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-semibold hover:bg-indigo-100 transition flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3 text-indigo-600" />
                          Agreement & Checklist
                        </button>

                        <button
                          onClick={() => handleCompleteStay(bk.id)}
                          className="px-3.5 py-1 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-xs"
                        >
                          Mark stay complete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {bk.message && (
                  <p className="text-xs text-gray-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-gray-100 dark:border-slate-800">
                    <span className="font-semibold text-gray-800 dark:text-slate-200">Your note: </span>
                    {bk.message}
                  </p>
                )}

                {/* Review Section (Unlocks only on completed_stay) */}
                {bk.status === 'completed_stay' && (
                  <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        Write a review (verified stay)
                      </h4>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                        One verified review per tenancy
                      </span>
                    </div>

                    {(bk as any).hasReviewed || (bk as any).review ? (
                      <div className="p-3 bg-white dark:bg-slate-800 rounded-lg border border-emerald-100 dark:border-slate-750 text-xs space-y-1">
                        <div className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          ★ {(bk as any).review?.score || 5} / 5 Score submitted
                        </div>
                        <p className="text-gray-700 dark:text-slate-300 italic">"{(bk as any).review?.text || 'Great stay!'}"</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {reviewMessageMap[bk.id] && (
                          <div className="p-2 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs rounded font-medium border border-emerald-200 dark:border-emerald-800">
                            {reviewMessageMap[bk.id]}
                          </div>
                        )}

                        <div className="flex items-center gap-4">
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-700 dark:text-slate-300 mb-1">Score</label>
                            <select
                              value={reviewScoreMap[bk.id] || 5}
                              onChange={(e) =>
                                setReviewScoreMap({ ...reviewScoreMap, [bk.id]: Number(e.target.value) })
                              }
                              className="text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                            >
                              <option value={5}>5 - Excellent</option>
                              <option value={4}>4 - Very Good</option>
                              <option value={3}>3 - Average</option>
                              <option value={2}>2 - Poor</option>
                              <option value={1}>1 - Terrible</option>
                            </select>
                          </div>

                          <div className="flex-1">
                            <label className="block text-[11px] font-semibold text-gray-700 dark:text-slate-300 mb-1">Comment</label>
                            <input
                              type="text"
                              value={reviewTextMap[bk.id] || ''}
                              onChange={(e) =>
                                setReviewTextMap({ ...reviewTextMap, [bk.id]: e.target.value })
                              }
                              placeholder="How was the stay? Cleanliness, amenities, landlord cooperativeness..."
                              className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => handleSubmitReview(bk.id)}
                          disabled={submittingReviewId === bk.id}
                          className="px-4 py-2 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-xs transition disabled:opacity-50"
                        >
                          {submittingReviewId === bk.id ? 'Submitting...' : 'Submit review'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      )}

      <RentAgreementModal
        property={selectedPropertyForModal}
        isOpen={showAgreementModal}
        onClose={() => setShowAgreementModal(false)}
      />

      <MaintenanceModal
        defaultPropertyId={maintenanceModalDefault.id}
        defaultPropertyTitle={maintenanceModalDefault.title}
        isOpen={showMaintenanceModal}
        onClose={() => {
          setShowMaintenanceModal(false);
          fetchMaintenanceTickets();
        }}
      />

      <ExpenseSplitterModal
        isOpen={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
      />
    </div>
  );
};
