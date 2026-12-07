import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, ShieldAlert, CheckCircle2, Camera, Sparkles } from 'lucide-react';
import { UserAvatar } from '../components/UserAvatar';
import { AvatarPickerModal } from '../components/AvatarPickerModal';

export const ProfilePage: React.FC = () => {
  const { user, token, refreshUser } = useAuth();
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);

  const [name, setName] = useState(user?.name || '');
  const [college, setCollege] = useState(user?.college || '');
  const [phone, setPhone] = useState(user?.phone || '');

  // Roommate preferences
  const [sleepSchedule, setSleepSchedule] = useState<'early' | 'late' | 'flexible'>(
    user?.roommatePrefs?.sleepSchedule || 'flexible'
  );
  const [diet, setDiet] = useState<'veg' | 'non-veg' | 'both'>(
    user?.roommatePrefs?.diet || 'both'
  );
  const [smoking, setSmoking] = useState<'no' | 'yes' | 'occasional'>(
    user?.roommatePrefs?.smoking || 'no'
  );
  const [studyHabits, setStudyHabits] = useState<'quiet' | 'moderate' | 'social'>(
    user?.roommatePrefs?.studyHabits || 'moderate'
  );
  const [lookingForRoommate, setLookingForRoommate] = useState(
    Boolean(user?.roommatePrefs?.lookingForRoommate)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setCollege(user.college || '');
      setPhone(user.phone || '');
      if (user.roommatePrefs) {
        setSleepSchedule(user.roommatePrefs.sleepSchedule || 'flexible');
        setDiet(user.roommatePrefs.diet || 'both');
        setSmoking(user.roommatePrefs.smoking || 'no');
        setStudyHabits(user.roommatePrefs.studyHabits || 'moderate');
        setLookingForRoommate(Boolean(user.roommatePrefs.lookingForRoommate));
      }
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSaving(true);
    setMessage(null);

    try {
      // 1. Update basic profile
      await fetch('/api/users/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, college, phone }),
      });

      // 2. Update roommate prefs if student
      if (user?.role === 'student') {
        await fetch('/api/users/me/roommate-prefs', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            sleepSchedule,
            diet,
            smoking,
            studyHabits,
            lookingForRoommate,
          }),
        });
      }

      await refreshUser();
      setMessage('Profile and roommate preferences saved successfully!');
    } catch {
      setMessage('Failed to save changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
          Profile
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 mt-1">
          Manage your personal details and roommate matching criteria.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-5">
        {/* User Avatar Showcase & Customization Card */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="relative group cursor-pointer" onClick={() => setIsAvatarModalOpen(true)}>
            <UserAvatar src={user?.avatarUrl} name={user?.name} role={user?.role} size="2xl" />
            <div className="absolute inset-0 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <Camera className="w-5 h-5 drop-shadow-md" />
            </div>
            <div className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full shadow-md border-2 border-white dark:border-slate-900">
              <Camera className="w-3 h-3" />
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-1.5">
                  <span>Profile Avatar</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300">
                    Live in Navbar & Chat
                  </span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select an auto-generated illustrated avatar, randomize new styles, or upload your photo.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(true)}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Customize Avatar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Verification Status Card */}
        <div className="p-3.5 bg-gray-50 dark:bg-slate-800/80 rounded-xl border border-gray-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user?.isVerified ? (
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            )}
            <div>
              <div className="text-xs font-bold text-gray-900 dark:text-white">
                {user?.isVerified ? 'Verified Account' : 'Unverified Account'}
              </div>
              <div className="text-[11px] text-gray-500 dark:text-slate-400">
                Role: <span className="capitalize font-semibold text-gray-700 dark:text-slate-300">{user?.role}</span>
              </div>
            </div>
          </div>

          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              user?.isVerified
                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
            }`}
          >
            {user?.isVerified ? 'Verified' : 'Pending verification'}
          </span>
        </div>

        {message && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold rounded-lg">
            {message}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">College</label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="Institution (e.g. DTU, NSUT)"
              className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Contact number"
              className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Roommate Preferences Section (matching Wireframe Page 8) */}
          {user?.role === 'student' && (
            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Roommate preferences
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Sleep schedule</label>
                  <select
                    value={sleepSchedule}
                    onChange={(e) => setSleepSchedule(e.target.value as any)}
                    className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="early">Early bird</option>
                    <option value="late">Night owl</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Diet</label>
                  <select
                    value={diet}
                    onChange={(e) => setDiet(e.target.value as any)}
                    className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="veg">Vegetarian</option>
                    <option value="non-veg">Non-vegetarian</option>
                    <option value="both">Both</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Smoking</label>
                  <select
                    value={smoking}
                    onChange={(e) => setSmoking(e.target.value as any)}
                    className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                    <option value="occasional">Occasional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">Study habits</label>
                  <select
                    value={studyHabits}
                    onChange={(e) => setStudyHabits(e.target.value as any)}
                    className="w-full text-xs rounded-lg border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="quiet">Quiet</option>
                    <option value="moderate">Moderate</option>
                    <option value="social">Social</option>
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lookingForRoommate}
                    onChange={(e) => setLookingForRoommate(e.target.checked)}
                    className="rounded text-blue-600 border-gray-300 dark:border-slate-700"
                  />
                  I am looking for a roommate (Opt-in to appear in roommate finder)
                </label>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition shadow-xs disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>

      <AvatarPickerModal
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
      />
    </div>
  );
};
