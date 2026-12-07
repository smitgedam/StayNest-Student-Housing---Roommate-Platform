import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  Sparkles,
  Shuffle,
  Check,
  RotateCcw,
  User as UserIcon,
  Image as ImageIcon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  PRESET_AVATARS,
  generateRandomAvatar,
  getInitialsAvatar,
  compressImageToDataUrl,
} from '../utils/avatarUtils';
import { UserAvatar } from './UserAvatar';

interface AvatarPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAvatarUpdated?: (newUrl: string) => void;
}

export const AvatarPickerModal: React.FC<AvatarPickerModalProps> = ({
  isOpen,
  onClose,
  onAvatarUpdated,
}) => {
  const { user, token, refreshUser, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedAvatar, setSelectedAvatar] = useState<string>(
    user?.avatarUrl || getInitialsAvatar(user?.name || 'User', user?.role)
  );
  const [activeCategory, setActiveCategory] = useState<'all' | 'students' | 'characters' | 'gradients'>('all');
  const [dynamicAvatars, setDynamicAvatars] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerateRandom = () => {
    const newAvatars = [
      generateRandomAvatar(),
      generateRandomAvatar(),
      generateRandomAvatar(),
      generateRandomAvatar(),
    ];
    setDynamicAvatars(newAvatars);
    setSelectedAvatar(newAvatars[0]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Image size must be less than 5MB.');
      return;
    }

    setErrorMsg(null);
    setIsUploading(true);
    try {
      const compressedDataUrl = await compressImageToDataUrl(file, 256);
      setSelectedAvatar(compressedDataUrl);
    } catch {
      setErrorMsg('Failed to process image. Please try another file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    if (!token || !user) return;
    setIsSaving(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/users/me/avatar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ avatarUrl: selectedAvatar }),
      });

      if (!res.ok) {
        throw new Error('Failed to update avatar');
      }

      const updatedUser = await res.json();
      updateUser(updatedUser);
      await refreshUser();
      if (onAvatarUpdated) {
        onAvatarUpdated(selectedAvatar);
      }
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Error saving avatar. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredPresets = activeCategory === 'all'
    ? PRESET_AVATARS
    : PRESET_AVATARS.filter((p) => p.category === activeCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Profile Avatar</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Choose an illustrated avatar, generate random, or upload</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {errorMsg && (
            <div className="p-3 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold rounded-xl">
              {errorMsg}
            </div>
          )}

          {/* Current Selection Preview */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <UserAvatar src={selectedAvatar} name={user?.name} role={user?.role} size="2xl" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-0.5">
                Avatar Preview
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                {user?.name || 'Your Account'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                {user?.role?.replace('_', ' ') || 'Student'} • StayNest Community
              </p>

              <div className="flex items-center gap-2 mt-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold hover:border-blue-500 transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  <span>{isUploading ? 'Processing...' : 'Upload Photo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedAvatar(getInitialsAvatar(user?.name || 'User', user?.role))}
                  className="px-2.5 py-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-xs font-semibold rounded-xl hover:bg-slate-200/60 dark:hover:bg-slate-700 transition flex items-center gap-1"
                  title="Reset to default initials"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Default</span>
                </button>
              </div>
            </div>
          </div>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            className="hidden"
          />

          {/* Dynamic Auto-Generator Row */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Auto-Generated Avatars
              </span>
              <button
                type="button"
                onClick={handleGenerateRandom}
                className="px-2.5 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>Randomize</span>
              </button>
            </div>

            {dynamicAvatars.length > 0 ? (
              <div className="grid grid-cols-4 gap-3">
                {dynamicAvatars.map((url, idx) => {
                  const isSel = selectedAvatar === url;
                  return (
                    <button
                      key={`dyn-${idx}`}
                      type="button"
                      onClick={() => setSelectedAvatar(url)}
                      className={`relative p-1.5 rounded-2xl border-2 transition cursor-pointer flex flex-col items-center hover:scale-105 ${
                        isSel
                          ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-blue-500/20'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                      }`}
                    >
                      <UserAvatar src={url} name={`Auto ${idx + 1}`} size="lg" />
                      {isSel && (
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGenerateRandom}
                className="w-full py-2.5 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition flex items-center justify-center gap-2 cursor-pointer bg-slate-50/50 dark:bg-slate-800/30"
              >
                <Shuffle className="w-3.5 h-3.5 text-blue-500" />
                <span>Click to Generate 4 Unique Avatars</span>
              </button>
            )}
          </div>

          {/* Preset Illustrated & Character Avatars */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Illustrated Presets
              </span>
              <div className="flex gap-1 text-[11px] font-semibold">
                {(['all', 'students', 'characters', 'gradients'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2 py-0.5 rounded-md transition capitalize ${
                      activeCategory === cat
                        ? 'bg-slate-900 dark:bg-blue-600 text-white font-bold'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 max-h-48 overflow-y-auto p-1">
              {filteredPresets.map((preset) => {
                const isSel = selectedAvatar === preset.url;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedAvatar(preset.url)}
                    className={`relative p-1.5 rounded-2xl border-2 transition cursor-pointer flex flex-col items-center hover:scale-105 ${
                      isSel
                        ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-blue-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-300'
                    }`}
                    title={preset.name}
                  >
                    <UserAvatar src={preset.url} name={preset.name} size="md" />
                    <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400 mt-1 truncate max-w-13.75[55px] text-center">
                      {preset.name}
                    </span>
                    {isSel && (
                      <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                        <Check className="w-2 h-2 stroke-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-md shadow-blue-600/30 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {isSaving ? (
              <span>Saving...</span>
            ) : (
              <>
                <Check className="w-3.5 h-3.5 stroke-3" />
                <span>Save Avatar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
