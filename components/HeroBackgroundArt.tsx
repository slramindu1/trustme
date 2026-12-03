"use client";

export function HeroBackgroundScene({ index }: { index: number }) {
  if (index === 0) {
    // Slide 0: Warm Golden Yellow Backdrop + Two Stand-up Nutrition Pouches
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 72% 42%, #FFE382 0%, #F7C644 48%, #EAA928 100%)",
        }}
      >
        {/* Studio sunlight diagonal beam & floor plane */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.35) 0%, transparent 45%, rgba(168,104,10,0.22) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[24%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(224,158,34,0.35) 0%, rgba(196,130,18,0.55) 100%)",
          }}
        />

        {/* Product Group on Right Half */}
        <svg
          viewBox="0 0 560 540"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pouchMint" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B8E0D2" />
              <stop offset="55%" stopColor="#8CC7B5" />
              <stop offset="100%" stopColor="#6AA896" />
            </linearGradient>
            <linearGradient id="pouchPeach" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9E7D" />
              <stop offset="50%" stopColor="#F57A58" />
              <stop offset="100%" stopColor="#D95838" />
            </linearGradient>
            <linearGradient id="pouchHighlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
            </linearGradient>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          {/* Ground Contact Shadows */}
          <ellipse cx="322" cy="434" rx="70" ry="14" fill="#9E6208" opacity="0.35" filter="url(#softShadow)" />
          <ellipse cx="428" cy="442" rx="82" ry="16" fill="#8C5205" opacity="0.42" filter="url(#softShadow)" />

          {/* Back Mint Pouch */}
          <g transform="translate(245, 165)">
            <path
              d="M14,0 L126,0 C132,0 136,5 137,12 L146,245 C147,258 136,268 122,268 L18,268 C4,268 -6,258 -5,245 L4,12 C5,5 8,0 14,0 Z"
              fill="url(#pouchMint)"
            />
            <path
              d="M14,0 L126,0 C132,0 136,5 137,12 L146,245 C147,258 136,268 122,268 L18,268 C4,268 -6,258 -5,245 L4,12 C5,5 8,0 14,0 Z"
              fill="url(#pouchHighlight)"
            />
            {/* Top crimp & tear notch */}
            <rect x="6" y="18" width="128" height="2" fill="#5D9A88" opacity="0.45" />
            {/* Botanical graphic */}
            <circle cx="70" cy="145" r="34" fill="#F9C74F" opacity="0.88" />
            <path d="M52,190 Q70,130 92,110 Q75,155 62,195 Z" fill="#2D6A4F" opacity="0.7" />
            <rect x="42" y="54" width="56" height="8" rx="4" fill="#ffffff" opacity="0.75" />
            <rect x="52" y="68" width="36" height="5" rx="2.5" fill="#ffffff" opacity="0.55" />
          </g>

          {/* Front Peach/Coral Pouch */}
          <g transform="translate(348, 128)">
            <path
              d="M16,0 L144,0 C151,0 155,6 156,14 L166,288 C167,303 155,314 139,314 L21,314 C5,314 -7,303 -6,288 L4,14 C5,6 9,0 16,0 Z"
              fill="url(#pouchPeach)"
            />
            <path
              d="M16,0 L144,0 C151,0 155,6 156,14 L166,288 C167,303 155,314 139,314 L21,314 C5,314 -7,303 -6,288 L4,14 C5,6 9,0 16,0 Z"
              fill="url(#pouchHighlight)"
            />
            {/* Top seal & zip line */}
            <rect x="7" y="20" width="146" height="2.5" fill="#B83D20" opacity="0.35" />
            <rect x="7" y="25" width="146" height="1.5" fill="#FFE0D6" opacity="0.4" />
            {/* Brand & Botanical details */}
            <rect x="48" y="60" width="64" height="10" rx="5" fill="#FFF7F2" opacity="0.9" />
            <rect x="58" y="76" width="44" height="6" rx="3" fill="#FFF7F2" opacity="0.65" />
            <circle cx="80" cy="172" r="44" fill="#FFE8D6" opacity="0.92" />
            <path d="M52,212 Q80,145 112,126 Q92,175 74,218 Z" fill="#1B4332" opacity="0.72" />
            <circle cx="96" cy="166" r="16" fill="#FF6B4A" opacity="0.88" />
            <circle cx="66" cy="186" r="11" fill="#F4A261" opacity="0.9" />
          </g>
        </svg>
      </div>
    );
  }

  if (index === 1) {
    // Slide 1: Cool Sky-Blue Studio Backdrop + Blue Athletic Sneaker
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 70% 38%, #E3F1FC 0%, #A9CEE9 55%, #75A8D1 100%)",
        }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-[26%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(100,152,196,0.28) 0%, rgba(69,120,166,0.52) 100%)",
          }}
        />
        <svg
          viewBox="0 0 560 540"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="shoeUpper" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="55%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="shoeAccent" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="shoeSole" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DCE6F2" />
            </linearGradient>
            <filter id="shoeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          {/* Minimal Geometric Pedestal */}
          <ellipse cx="405" cy="410" rx="120" ry="22" fill="#325E86" opacity="0.32" filter="url(#shoeShadow)" />
          <rect x="295" y="395" width="225" height="65" rx="18" fill="#EBF4FC" opacity="0.65" />

          {/* Blue Sneaker */}
          <g transform="translate(245, 195) rotate(-11)">
            {/* Midsole */}
            <path
              d="M20,165 Q130,175 268,158 Q282,155 278,176 Q268,194 140,198 Q26,198 14,182 Q10,170 20,165 Z"
              fill="url(#shoeSole)"
            />
            {/* Outsole stripe */}
            <path
              d="M16,184 Q138,197 274,178 L272,186 Q138,205 18,190 Z"
              fill="#1E3A8A"
              opacity="0.85"
            />
            {/* Upper body */}
            <path
              d="M26,166 C20,130 34,92 62,74 L96,42 C106,34 118,42 128,58 C142,78 164,84 188,80 L236,104 C264,118 276,138 270,158 Q140,174 26,166 Z"
              fill="url(#shoeUpper)"
            />
            {/* Side swoosh / panel */}
            <path
              d="M68,132 Q138,118 205,94 Q175,134 95,152 Z"
              fill="url(#shoeAccent)"
              opacity="0.95"
            />
            {/* Collar & Tongue highlight */}
            <path
              d="M62,74 Q88,62 118,86 L92,102 Q72,94 62,74 Z"
              fill="#93C5FD"
              opacity="0.7"
            />
            {/* Laces */}
            <line x1="138" y1="68" x2="162" y2="62" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
            <line x1="154" y1="80" x2="178" y2="74" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
            <line x1="172" y1="92" x2="196" y2="86" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }

  // Slide 2: Warm Peach-Orange Studio Backdrop + Frosted Orange Juice Bottle
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 72% 40%, #FFE8CC 0%, #FDC183 52%, #F09343 100%)",
      }}
    >
      <div
        className="absolute bottom-0 left-0 right-0 h-[25%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(235,135,54,0.28) 0%, rgba(198,98,24,0.52) 100%)",
        }}
      />
      <svg
        viewBox="0 0 560 540"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="juiceBottle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF9F43" />
            <stop offset="45%" stopColor="#FF7B1C" />
            <stop offset="100%" stopColor="#D9530D" />
          </linearGradient>
          <linearGradient id="bottleGloss" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
          </linearGradient>
          <filter id="juiceShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
        </defs>

        {/* Shadow */}
        <ellipse cx="405" cy="436" rx="88" ry="18" fill="#9A4306" opacity="0.38" filter="url(#juiceShadow)" />

        {/* Fresh Orange Slice behind bottle */}
        <g transform="translate(445, 365)">
          <circle cx="0" cy="0" r="46" fill="#FF7A1A" />
          <circle cx="0" cy="0" r="39" fill="#FFF2D6" />
          <circle cx="0" cy="0" r="34" fill="#FF9838" />
        </g>

        {/* Orange Juice Bottle */}
        <g transform="translate(345, 118)">
          {/* Cap */}
          <rect x="34" y="0" width="52" height="28" rx="6" fill="#FFF7EB" />
          <rect x="34" y="18" width="52" height="10" rx="2" fill="#E8D5BC" />
          {/* Neck */}
          <path d="M38,28 L82,28 L94,76 L26,76 Z" fill="url(#juiceBottle)" />
          {/* Body */}
          <rect x="14" y="72" width="92" height="242" rx="28" fill="url(#juiceBottle)" />
          <rect x="14" y="72" width="92" height="242" rx="28" fill="url(#bottleGloss)" />
          {/* Minimal Label */}
          <rect x="22" y="148" width="76" height="96" rx="12" fill="#FFFBF5" opacity="0.94" />
          <circle cx="60" cy="186" r="18" fill="#FF8C32" opacity="0.9" />
          <rect x="36" y="214" width="48" height="6" rx="3" fill="#2A1F1A" opacity="0.8" />
          <rect x="44" y="226" width="32" height="4" rx="2" fill="#2A1F1A" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
}
