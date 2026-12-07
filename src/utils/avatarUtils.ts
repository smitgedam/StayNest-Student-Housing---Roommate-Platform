// Comprehensive Avatar Utilities: Auto-generation, SVG Presets, and Image Processing

export interface AvatarPreset {
  id: string;
  name: string;
  category: 'students' | 'characters' | 'gradients';
  url: string;
}

// Crisp, lightweight standalone SVG avatars encoded as clean Data URIs for 100% offline & instantaneous rendering
export const PRESET_AVATARS: AvatarPreset[] = [
  // --- Category: Students & Campus Life ---
  {
    id: 'student-tech',
    name: 'Tech Scholar',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#3b82f6"/>
        <!-- Head -->
        <circle cx="50" cy="42" r="20" fill="#fde047"/>
        <!-- Hair -->
        <path d="M 30 38 Q 50 18 70 38 Q 65 24 50 24 Q 35 24 30 38 Z" fill="#1e293b"/>
        <!-- Glasses -->
        <rect x="36" y="38" width="11" height="8" rx="2" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="53" y="38" width="11" height="8" rx="2" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="47" y1="42" x2="53" y2="42" stroke="#0f172a" stroke-width="2"/>
        <!-- Smile -->
        <path d="M 44 53 Q 50 58 56 53" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <!-- Hoodie -->
        <path d="M 22 96 C 24 72 35 66 50 66 C 65 66 76 72 78 96 Z" fill="#1d4ed8"/>
        <polygon points="50,68 45,82 55,82" fill="#93c5fd"/>
      </svg>
    `)}`,
  },
  {
    id: 'student-creative',
    name: 'Creative Soul',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#ec4899"/>
        <!-- Head -->
        <circle cx="50" cy="44" r="20" fill="#fbcfe8"/>
        <!-- Beanie Hat -->
        <path d="M 28 36 Q 50 16 72 36 L 70 42 Q 50 36 30 42 Z" fill="#831843"/>
        <circle cx="50" cy="18" r="5" fill="#f43f5e"/>
        <!-- Eyes & Smile -->
        <circle cx="43" cy="45" r="2.5" fill="#0f172a"/>
        <circle cx="57" cy="45" r="2.5" fill="#0f172a"/>
        <path d="M 45 53 Q 50 58 55 53" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <!-- Jacket -->
        <path d="M 22 96 C 24 72 35 66 50 66 C 65 66 76 72 78 96 Z" fill="#9d174d"/>
        <line x1="50" y1="66" x2="50" y2="96" stroke="#fbcfe8" stroke-width="2"/>
      </svg>
    `)}`,
  },
  {
    id: 'student-scholar',
    name: 'The Academic',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#10b981"/>
        <!-- Head -->
        <circle cx="50" cy="42" r="20" fill="#fed7aa"/>
        <!-- Neat Hair -->
        <path d="M 30 36 Q 50 20 70 34 Q 68 22 50 22 Q 32 22 30 36 Z" fill="#451a03"/>
        <!-- Eyes & Smile -->
        <circle cx="43" cy="42" r="2.5" fill="#1e293b"/>
        <circle cx="57" cy="42" r="2.5" fill="#1e293b"/>
        <path d="M 44 51 Q 50 56 56 51" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
        <!-- Blazer & Tie -->
        <path d="M 22 96 C 24 70 35 65 50 65 C 65 65 76 70 78 96 Z" fill="#064e3b"/>
        <polygon points="50,65 44,78 56,78" fill="#ffffff"/>
        <polygon points="48,78 52,78 54,92 50,96 46,92" fill="#ef4444"/>
      </svg>
    `)}`,
  },
  {
    id: 'student-gamer',
    name: 'Gamer Pro',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#8b5cf6"/>
        <!-- Head -->
        <circle cx="50" cy="44" r="20" fill="#fed7aa"/>
        <!-- Gaming Headset -->
        <path d="M 26 44 A 24 24 0 0 1 74 44" fill="none" stroke="#1e1b4b" stroke-width="5"/>
        <rect x="23" y="38" width="8" height="16" rx="4" fill="#a855f7"/>
        <rect x="69" y="38" width="8" height="16" rx="4" fill="#a855f7"/>
        <!-- Eyes & Smile -->
        <circle cx="43" cy="44" r="2.5" fill="#1e1b4b"/>
        <circle cx="57" cy="44" r="2.5" fill="#1e1b4b"/>
        <path d="M 45 52 Q 50 57 55 52" fill="none" stroke="#1e1b4b" stroke-width="2" stroke-linecap="round"/>
        <!-- Hoodie -->
        <path d="M 22 96 C 24 72 35 67 50 67 C 65 67 76 72 78 96 Z" fill="#4c1d95"/>
      </svg>
    `)}`,
  },
  {
    id: 'student-athlete',
    name: 'Campus Athlete',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#f97316"/>
        <!-- Head -->
        <circle cx="50" cy="44" r="20" fill="#fde68a"/>
        <!-- Sporty Headband -->
        <rect x="29" y="30" width="42" height="7" rx="3.5" fill="#ef4444"/>
        <circle cx="43" cy="44" r="2.5" fill="#1e293b"/>
        <circle cx="57" cy="44" r="2.5" fill="#1e293b"/>
        <path d="M 44 52 Q 50 58 56 52" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
        <!-- Jersey -->
        <path d="M 22 96 C 24 70 35 66 50 66 C 65 66 76 70 78 96 Z" fill="#ea580c"/>
        <text x="50" y="86" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle" font-family="sans-serif">7</text>
      </svg>
    `)}`,
  },
  {
    id: 'student-bookworm',
    name: 'Bookworm',
    category: 'students',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#0284c7"/>
        <!-- Head -->
        <circle cx="50" cy="42" r="20" fill="#fef08a"/>
        <!-- Curly hair -->
        <circle cx="34" cy="30" r="7" fill="#713f12"/>
        <circle cx="44" cy="24" r="7" fill="#713f12"/>
        <circle cx="56" cy="24" r="7" fill="#713f12"/>
        <circle cx="66" cy="30" r="7" fill="#713f12"/>
        <!-- Round wire glasses -->
        <circle cx="42" cy="42" r="6" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="58" cy="42" r="6" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="48" y1="42" x2="52" y2="42" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Smile -->
        <path d="M 45 52 Q 50 56 55 52" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        <!-- Sweater -->
        <path d="M 22 96 C 24 72 35 66 50 66 C 65 66 76 72 78 96 Z" fill="#0369a1"/>
      </svg>
    `)}`,
  },

  // --- Category: Fun & Characters ---
  {
    id: 'char-fox',
    name: 'Smart Fox',
    category: 'characters',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#ea580c"/>
        <!-- Ears -->
        <polygon points="26,45 32,15 48,34" fill="#c2410c"/>
        <polygon points="74,45 68,15 52,34" fill="#c2410c"/>
        <polygon points="30,40 34,22 44,34" fill="#fed7aa"/>
        <polygon points="70,40 66,22 56,34" fill="#fed7aa"/>
        <!-- Face -->
        <ellipse cx="50" cy="54" rx="28" ry="24" fill="#f97316"/>
        <!-- White cheeks -->
        <path d="M 22 56 Q 36 68 50 58 Q 64 68 78 56 Q 66 76 50 76 Q 34 76 22 56 Z" fill="#fff7ed"/>
        <!-- Nose -->
        <polygon points="46,58 54,58 50,64" fill="#18181b"/>
        <!-- Eyes -->
        <circle cx="36" cy="48" r="3.5" fill="#18181b"/>
        <circle cx="64" cy="48" r="3.5" fill="#18181b"/>
      </svg>
    `)}`,
  },
  {
    id: 'char-panda',
    name: 'Chill Panda',
    category: 'characters',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#059669"/>
        <!-- Ears -->
        <circle cx="28" cy="28" r="10" fill="#1e293b"/>
        <circle cx="72" cy="28" r="10" fill="#1e293b"/>
        <!-- Face -->
        <circle cx="50" cy="52" r="28" fill="#ffffff"/>
        <!-- Eye Patches -->
        <ellipse cx="38" cy="48" rx="8" ry="10" fill="#1e293b" transform="rotate(-15 38 48)"/>
        <ellipse cx="62" cy="48" rx="8" ry="10" fill="#1e293b" transform="rotate(15 62 48)"/>
        <!-- Eye pupils -->
        <circle cx="40" cy="48" r="2.5" fill="#ffffff"/>
        <circle cx="60" cy="48" r="2.5" fill="#ffffff"/>
        <!-- Nose & Mouth -->
        <ellipse cx="50" cy="58" rx="4" ry="3" fill="#1e293b"/>
        <path d="M 46 63 Q 50 67 54 63" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `)}`,
  },
  {
    id: 'char-astro',
    name: 'Astronaut',
    category: 'characters',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#1e1b4b"/>
        <!-- Helmet -->
        <circle cx="50" cy="48" r="26" fill="#f8fafc"/>
        <!-- Visor Gradient -->
        <defs>
          <linearGradient id="astroVisor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="50%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#d946ef"/>
          </linearGradient>
        </defs>
        <rect x="30" y="36" width="40" height="24" rx="10" fill="url(#astroVisor)"/>
        <!-- Visor Glare -->
        <ellipse cx="38" cy="42" rx="4" ry="2" fill="#ffffff" opacity="0.8" transform="rotate(-30 38 42)"/>
        <!-- Space Suit Collar -->
        <path d="M 28 84 C 28 72 38 68 50 68 C 62 68 72 72 72 84 Z" fill="#e2e8f0"/>
      </svg>
    `)}`,
  },
  {
    id: 'char-bot',
    name: 'Friendly Bot',
    category: 'characters',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#0284c7"/>
        <!-- Antenna -->
        <line x1="50" y1="18" x2="50" y2="28" stroke="#cbd5e1" stroke-width="3"/>
        <circle cx="50" cy="16" r="4" fill="#38bdf8"/>
        <!-- Head -->
        <rect x="26" y="28" width="48" height="38" rx="10" fill="#f1f5f9"/>
        <!-- Screen Eye area -->
        <rect x="32" y="36" width="36" height="18" rx="6" fill="#0f172a"/>
        <!-- LED Eyes -->
        <circle cx="41" cy="45" r="3.5" fill="#38bdf8"/>
        <circle cx="59" cy="45" r="3.5" fill="#38bdf8"/>
        <!-- Smile -->
        <path d="M 42 58 Q 50 63 58 58" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Body -->
        <path d="M 32 94 C 32 76 40 70 50 70 C 60 70 68 76 68 94 Z" fill="#cbd5e1"/>
      </svg>
    `)}`,
  },

  // --- Category: Modern Gradients & Minimal Geometric ---
  {
    id: 'grad-aurora',
    name: 'Aurora Pulse',
    category: 'gradients',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4ade80"/>
            <stop offset="50%" stop-color="#06b6d4"/>
            <stop offset="100%" stop-color="#3b82f6"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#aurora)"/>
        <circle cx="38" cy="38" r="16" fill="#ffffff" opacity="0.35"/>
        <circle cx="68" cy="65" r="22" fill="#1e3a8a" opacity="0.25"/>
      </svg>
    `)}`,
  },
  {
    id: 'grad-sunset',
    name: 'Sunset Glow',
    category: 'gradients',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="sunsetGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="50%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#eab308"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#sunsetGrad)"/>
        <circle cx="50" cy="50" r="24" fill="#ffffff" opacity="0.3"/>
        <circle cx="60" cy="40" r="14" fill="#ffffff" opacity="0.4"/>
      </svg>
    `)}`,
  },
  {
    id: 'grad-cosmic',
    name: 'Cosmic Violet',
    category: 'gradients',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="cosmicGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c084fc"/>
            <stop offset="50%" stop-color="#7c3aed"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#cosmicGrad)"/>
        <polygon points="50,22 62,45 85,50 66,66 70,90 50,76 30,90 34,66 15,50 38,45" fill="#fef08a" opacity="0.5"/>
      </svg>
    `)}`,
  },
  {
    id: 'grad-ocean',
    name: 'Deep Pacific',
    category: 'gradients',
    url: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="50%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#oceanGrad)"/>
        <path d="M 0 55 Q 25 40 50 55 T 100 55 L 100 100 L 0 100 Z" fill="#0369a1" opacity="0.5"/>
        <path d="M 0 68 Q 25 55 50 68 T 100 68 L 100 100 L 0 100 Z" fill="#082f49" opacity="0.6"/>
      </svg>
    `)}`,
  },
];

// Generate an ultra-crisp random avatar based on a random seed
export function generateRandomAvatar(customSeed?: string): string {
  const seed = customSeed || Math.random().toString(36).substring(2, 9);
  const colorPalettes = [
    { bg: '#2563eb', secondary: '#93c5fd', accent: '#fbbf24' },
    { bg: '#7c3aed', secondary: '#c4b5fd', accent: '#f43f5e' },
    { bg: '#059669', secondary: '#6ee7b7', accent: '#f59e0b' },
    { bg: '#db2777', secondary: '#fbcfe8', accent: '#38bdf8' },
    { bg: '#ea580c', secondary: '#fed7aa', accent: '#10b981' },
    { bg: '#0891b2', secondary: '#a5f3fc', accent: '#ec4899' },
    { bg: '#4f46e5', secondary: '#a5b4fc', accent: '#34d399' },
  ];

  // Hash seed to determine palette & shapes
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const pal = colorPalettes[Math.abs(hash) % colorPalettes.length];
  const eyesVariant = Math.abs(hash >> 2) % 4;
  const mouthVariant = Math.abs(hash >> 4) % 3;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="rndGrad_${seed}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${pal.bg}"/>
          <stop offset="100%" stop-color="${pal.secondary}"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#rndGrad_${seed})"/>
      <!-- Soft face pod -->
      <circle cx="50" cy="46" r="22" fill="#ffffff" opacity="0.95"/>
      <!-- Eyes -->
      ${
        eyesVariant === 0
          ? `<circle cx="41" cy="44" r="3" fill="#0f172a"/><circle cx="59" cy="44" r="3" fill="#0f172a"/>`
          : eyesVariant === 1
          ? `<rect x="37" y="42" width="8" height="5" rx="1.5" fill="#0f172a"/><rect x="55" y="42" width="8" height="5" rx="1.5" fill="#0f172a"/>`
          : eyesVariant === 2
          ? `<path d="M 37 45 Q 41 40 45 45" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><path d="M 55 45 Q 59 40 63 45" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>`
          : `<circle cx="41" cy="44" r="3.5" fill="#0f172a"/><circle cx="59" cy="44" r="3.5" fill="#0f172a"/><circle cx="42" cy="43" r="1" fill="#ffffff"/><circle cx="60" cy="43" r="1" fill="#ffffff"/>`
      }
      <!-- Cheeks -->
      <circle cx="34" cy="50" r="3" fill="#f43f5e" opacity="0.5"/>
      <circle cx="66" cy="50" r="3" fill="#f43f5e" opacity="0.5"/>
      <!-- Mouth -->
      ${
        mouthVariant === 0
          ? `<path d="M 44 54 Q 50 60 56 54" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>`
          : mouthVariant === 1
          ? `<circle cx="50" cy="55" r="3" fill="#0f172a"/>`
          : `<path d="M 43 54 Q 50 59 57 54 Z" fill="#0f172a"/>`
      }
      <!-- Body -->
      <path d="M 24 96 C 26 72 36 68 50 68 C 64 68 74 72 76 96 Z" fill="${pal.accent}"/>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Generate an initials fallback avatar with beautiful gradient
export function getInitialsAvatar(name: string, role?: string): string {
  const cleanName = (name || 'User').trim();
  const initials = cleanName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('') || 'U';

  const roleGradients: Record<string, [string, string]> = {
    student: ['#2563eb', '#1d4ed8'],
    owner: ['#059669', '#047857'],
    mess_provider: ['#d97706', '#b45309'],
    admin: ['#dc2626', '#991b1b'],
  };

  const [c1, c2] = roleGradients[role || 'student'] || ['#3b82f6', '#1d4ed8'];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="initGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#initGrad)"/>
      <text x="50" y="58" font-size="${initials.length > 1 ? '34' : '40'}" font-weight="800" fill="#ffffff" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" letter-spacing="-1">
        ${initials}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Client-side image compressor for uploaded avatars
export async function compressImageToDataUrl(file: File, maxDimension = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Save as WebP or JPEG with 85% quality
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        resolve(dataUrl);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}
