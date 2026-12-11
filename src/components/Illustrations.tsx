import React from 'react';

export const BrandHeartLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="heartGrad" x1="8" y1="10" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF5F9E" />
        <stop offset="50%" stopColor="#B845F6" />
        <stop offset="100%" stopColor="#6B46FF" />
      </linearGradient>
      <filter id="heartGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#8B5CF6" floodOpacity="0.35" />
      </filter>
    </defs>
    <path
      d="M32 54C32 54 9 39.6 9 22.8C9 15.1 15 9.5 22.2 9.5C26.7 9.5 30.4 11.8 32 14.8C33.6 11.8 37.3 9.5 41.8 9.5C49 9.5 55 15.1 55 22.8C55 39.6 32 54 32 54Z"
      fill="url(#heartGrad)"
      filter="url(#heartGlow)"
    />
    <path
      d="M15 30.5H23.5L27 23L31.5 38.5L36 26L39.5 30.5H49"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SmartwatchIllustration: React.FC<{ className?: string }> = ({
  className = 'w-28 h-32',
}) => (
  <svg viewBox="0 0 140 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="strapTop" x1="50" y1="6" x2="90" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C4B5FD" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
      <linearGradient id="strapBottom" x1="50" y1="110" x2="90" y2="154" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#A78BFA" />
      </linearGradient>
      <linearGradient id="watchCase" x1="30" y1="36" x2="110" y2="124" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DDD6FE" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
      <linearGradient id="watchScreen" x1="38" y1="44" x2="102" y2="116" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2E1A47" />
        <stop offset="100%" stopColor="#1B102E" />
      </linearGradient>
      <linearGradient id="miniHeart" x1="56" y1="64" x2="84" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF6B9E" />
        <stop offset="100%" stopColor="#C084FC" />
      </linearGradient>
    </defs>
    {/* Soft shadow */}
    <ellipse cx="70" cy="148" rx="34" ry="7" fill="#7C3AED" fillOpacity="0.16" />
    {/* Top & bottom straps */}
    <path d="M51 16C51 11.6 54.6 8 59 8H81C85.4 8 89 11.6 89 16V44H51V16Z" fill="url(#strapTop)" />
    <path d="M51 116H89V140C89 144.4 85.4 148 81 148H59C54.6 148 51 144.4 51 140V116Z" fill="url(#strapBottom)" />
    {/* Side crown */}
    <rect x="108" y="66" width="7" height="16" rx="3.5" fill="#9333EA" />
    {/* Watch body */}
    <rect x="31" y="38" width="78" height="84" rx="22" fill="url(#watchCase)" />
    <rect x="35" y="42" width="70" height="76" rx="18" fill="url(#watchScreen)" />
    {/* Screen glare */}
    <path d="M44 46H82C86 46 90 48 92 52C76 52 54 62 42 74V54C42 49.5 44 46 44 46Z" fill="white" fillOpacity="0.08" />
    {/* Heart on screen */}
    <path
      d="M70 93C70 93 52 81.8 52 69.5C52 63.7 56.6 59.5 62.2 59.5C65.7 59.5 68.7 61.3 70 63.7C71.3 61.3 74.3 59.5 77.8 59.5C83.4 59.5 88 63.7 88 69.5C88 81.8 70 93 70 93Z"
      fill="url(#miniHeart)"
    />
    <path
      d="M56 75H63L66 69L69.5 80.5L73 71.5L75.5 75H83.5"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg viewBox="0 0 560 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="matGrad" x1="160" y1="60" x2="360" y2="195" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C4B5FD" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
      <linearGradient id="bottleGrad" x1="370" y1="30" x2="425" y2="185" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBCFE8" />
        <stop offset="55%" stopColor="#E9D5FF" />
        <stop offset="100%" stopColor="#C4B5FD" />
      </linearGradient>
      <linearGradient id="dumbbellGrad" x1="230" y1="135" x2="365" y2="215" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDA4AF" />
        <stop offset="100%" stopColor="#F472B6" />
      </linearGradient>
      <linearGradient id="sunGlow" x1="250" y1="0" x2="450" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="potGrad" x1="440" y1="115" x2="515" y2="185" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF5F5" />
        <stop offset="100%" stopColor="#F3E8FF" />
      </linearGradient>
    </defs>

    {/* Warm sunlit window glow */}
    <rect x="260" y="0" width="210" height="160" rx="18" fill="url(#sunGlow)" />
    <rect x="295" y="10" width="60" height="90" rx="6" fill="#FFFBEB" fillOpacity="0.65" />
    <rect x="365" y="10" width="60" height="90" rx="6" fill="#FFFBEB" fillOpacity="0.55" />

    {/* Potted plant */}
    <ellipse cx="482" cy="182" rx="42" ry="10" fill="#7C3AED" fillOpacity="0.1" />
    <path d="M446 118H518L508 175C506 181 498 184 482 184C466 184 458 181 456 175L446 118Z" fill="url(#potGrad)" />
    <path d="M446 118H518V125H446V118Z" fill="#FECDD3" fillOpacity="0.65" />
    {/* Plant leaves */}
    <path d="M482 118C480 86 458 55 436 48C452 74 468 96 482 118Z" fill="#4ADE80" />
    <path d="M482 118C485 75 505 38 534 32C518 65 498 94 482 118Z" fill="#22C55E" />
    <path d="M482 118C472 78 474 40 486 18C496 45 494 86 482 118Z" fill="#86EFAC" />
    <path d="M482 118C495 95 524 85 544 90C522 106 500 112 482 118Z" fill="#34D399" />

    {/* Rolled Lavender Yoga Mat */}
    <ellipse cx="268" cy="184" rx="135" ry="16" fill="#6D28D9" fillOpacity="0.14" />
    <path d="M165 92L345 78C364 78 380 96 380 120C380 144 364 162 345 162L165 174V92Z" fill="url(#matGrad)" />
    <ellipse cx="165" cy="133" rx="26" ry="41" fill="#A78BFA" />
    <ellipse cx="165" cy="133" rx="16" ry="26" fill="#7C3AED" />
    <ellipse cx="165" cy="133" rx="8" ry="13" fill="#5B21B6" />
    {/* Extended mat flap */}
    <path d="M115 174L280 164L295 186L105 196C98 190 103 177 115 174Z" fill="#A78BFA" />

    {/* Frosted Water Bottle */}
    <ellipse cx="395" cy="182" rx="28" ry="8" fill="#6D28D9" fillOpacity="0.12" />
    <rect x="370" y="54" width="52" height="122" rx="18" fill="url(#bottleGrad)" stroke="white" strokeOpacity="0.7" strokeWidth="2" />
    <rect x="378" y="68" width="10" height="92" rx="5" fill="white" fillOpacity="0.35" />
    {/* Bottle cap */}
    <rect x="378" y="34" width="36" height="22" rx="8" fill="#8B5CF6" />
    <path d="M412 39C424 39 428 48 424 58" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />

    {/* Pastel Pink Dumbbell */}
    <ellipse cx="298" cy="202" rx="68" ry="11" fill="#BE185D" fillOpacity="0.15" />
    {/* Handle */}
    <rect x="262" y="162" width="76" height="18" rx="9" transform="rotate(-11 262 162)" fill="#F9A8D4" />
    {/* Left weight */}
    <ellipse cx="256" cy="174" rx="22" ry="28" transform="rotate(-11 256 174)" fill="url(#dumbbellGrad)" />
    <ellipse cx="249" cy="175" rx="14" ry="20" transform="rotate(-11 249 175)" fill="#FBCFE8" />
    {/* Right weight */}
    <ellipse cx="338" cy="158" rx="22" ry="28" transform="rotate(-11 338 158)" fill="url(#dumbbellGrad)" />
    <ellipse cx="345" cy="157" rx="14" ry="20" transform="rotate(-11 345 157)" fill="#FB7185" />

    {/* Bowl of Berries & Bananas */}
    <ellipse cx="478" cy="212" rx="52" ry="11" fill="#6D28D9" fillOpacity="0.14" />
    <path d="M424 166H532C530 194 510 210 478 210C446 210 426 194 424 166Z" fill="#FFFFFF" />
    <ellipse cx="478" cy="166" rx="54" ry="12" fill="#F3E8FF" />
    {/* Berries & Banana slices */}
    <circle cx="448" cy="162" r="9" fill="#3B82F6" />
    <circle cx="462" cy="156" r="10" fill="#EF4444" />
    <circle cx="479" cy="154" r="11" fill="#F43F5E" />
    <circle cx="496" cy="158" r="10" fill="#6366F1" />
    <circle cx="511" cy="163" r="9" fill="#FDE047" />
    <circle cx="469" cy="166" r="8" fill="#FDE047" />
    <circle cx="489" cy="166" r="8" fill="#FB7185" />
  </svg>
);

export const RecommendationArt: React.FC<{
  type: 'workouts' | 'recipes' | 'sleep' | 'stress' | 'active';
}> = ({ type }) => {
  switch (type) {
    case 'workouts':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="bgW" x1="0" y1="0" x2="180" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F5F3FF" />
              <stop offset="1" stopColor="#EDE9FE" />
            </linearGradient>
          </defs>
          <rect width="180" height="110" rx="14" fill="url(#bgW)" />
          <ellipse cx="92" cy="84" rx="46" ry="9" fill="#8B5CF6" fillOpacity="0.15" />
          <rect x="64" y="48" width="54" height="14" rx="7" transform="rotate(-14 64 48)" fill="#A78BFA" />
          <ellipse cx="62" cy="59" rx="16" ry="22" transform="rotate(-14 62 59)" fill="#8B5CF6" />
          <ellipse cx="57" cy="60" rx="10" ry="15" transform="rotate(-14 57 60)" fill="#C4B5FD" />
          <ellipse cx="118" cy="45" rx="16" ry="22" transform="rotate(-14 118 45)" fill="#7C3AED" />
          <ellipse cx="123" cy="44" rx="10" ry="15" transform="rotate(-14 123 44)" fill="#A78BFA" />
        </svg>
      );
    case 'recipes':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" fill="none">
          <rect width="180" height="110" rx="14" fill="#FFF7ED" />
          <circle cx="90" cy="57" r="38" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="3" />
          <circle cx="90" cy="57" r="30" fill="#DCFCE7" />
          {/* Salad & grilled strips */}
          <circle cx="75" cy="48" r="8" fill="#4ADE80" />
          <circle cx="103" cy="50" r="9" fill="#22C55E" />
          <circle cx="80" cy="68" r="7" fill="#EF4444" />
          <circle cx="102" cy="67" r="6" fill="#F59E0B" />
          <rect x="78" y="46" width="24" height="20" rx="8" fill="#FDBA74" />
          <path d="M83 51H97M83 56H97M83 61H97" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sleep':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="bgS" x1="0" y1="0" x2="180" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A5B4FC" />
              <stop offset="1" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <rect width="180" height="110" rx="14" fill="url(#bgS)" />
          {/* Crescent moon */}
          <path d="M136 22C129 22 123 28 123 35C123 42 129 48 136 48C139 48 142 47 144 45C137 45 132 40 132 33C132 28 135 24 139 22C138 22 137 22 136 22Z" fill="#FEF08A" />
          <circle cx="46" cy="26" r="2" fill="white" fillOpacity="0.8" />
          <circle cx="72" cy="20" r="1.5" fill="white" fillOpacity="0.6" />
          {/* Soft pillow */}
          <rect x="34" y="44" width="112" height="46" rx="18" fill="#F5F3FF" />
          <rect x="42" y="50" width="96" height="34" rx="14" fill="#EDE9FE" />
        </svg>
      );
    case 'stress':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="bgSt" x1="0" y1="0" x2="180" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FAE8FF" />
              <stop offset="1" stopColor="#E9D5FF" />
            </linearGradient>
          </defs>
          <rect width="180" height="110" rx="14" fill="url(#bgSt)" />
          <rect x="40" y="82" width="100" height="16" rx="5" fill="#F5D0FE" />
          {/* Zen stones */}
          <ellipse cx="90" cy="74" rx="28" ry="11" fill="#818CF8" />
          <ellipse cx="90" cy="57" rx="21" ry="9" fill="#A78BFA" />
          <ellipse cx="90" cy="43" rx="15" ry="7" fill="#C4B5FD" />
          <ellipse cx="90" cy="31" rx="10" ry="5" fill="#DDD6FE" />
        </svg>
      );
    case 'active':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DBEAFE" />
              <stop offset="1" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>
          <rect width="180" height="110" rx="14" fill="url(#skyA)" />
          <circle cx="90" cy="44" r="18" fill="#FDE68A" fillOpacity="0.9" />
          {/* Green hills */}
          <path d="M0 68C35 55 60 65 90 65C120 65 145 55 180 68V110H0V68Z" fill="#86EFAC" />
          {/* Winding path */}
          <path d="M58 110L82 65H98L122 110H58Z" fill="#CBD5E1" />
          <path d="M90 67V108" stroke="#FEF08A" strokeWidth="2.5" strokeDasharray="5 4" />
        </svg>
      );
  }
};
