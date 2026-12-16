import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface SalahPostureGuideProps {
  step: number;
  title: string;
  childName?: string;
  childAvatar?: string;
}

export interface SalahPostureMeta {
  badge: string;
  cue: string;
  subtitle: string;
  simpleSteps: [string, string, string];
}

export const SALAH_POSTURE_META: Record<number, SalahPostureMeta> = {
  1: {
    badge: 'Posture 1 · Niyyah',
    cue: 'Stand calmly facing Qibla',
    subtitle: 'Eyes toward the place of Sujud',
    simpleSteps: [
      'Stand straight on your prayer mat facing the Qibla.',
      'Look gently down where your forehead will touch in Sujud.',
      'Make a quiet intention in your heart to pray for Allah.',
    ],
  },
  2: {
    badge: 'Posture 2 · Takbir',
    cue: 'Raise both hands to ears',
    subtitle: 'Palms facing forward · Allahu Akbar',
    simpleSteps: [
      'Lift both open hands up beside your ears or shoulders.',
      'Keep your palms facing forward toward the Qibla.',
      'Say "Allahu Akbar" clearly to begin your Salah.',
    ],
  },
  3: {
    badge: 'Posture 3 · Qiyam',
    cue: 'Right hand over left on chest',
    subtitle: 'Stand tall & recite Surah Al-Fatiha',
    simpleSteps: [
      'Place your right hand gently over your left hand.',
      'Stand still and calm with a soft heart.',
      'Recite Surah Al-Fatiha slowly, followed by a short Surah.',
    ],
  },
  4: {
    badge: 'Posture 4 · Ruku',
    cue: 'Straight back · Hands on knees',
    subtitle: 'Say Subhana Rabbiyal-Adhim 3 times',
    simpleSteps: [
      'Say "Allahu Akbar" and bend forward gently from your waist.',
      'Keep your back flat like a table and rest hands on knees.',
      'Say "Subhana Rabbiyal-Adhim" 3 times calmly.',
    ],
  },
  5: {
    badge: 'Posture 5 · Sujud',
    cue: 'Forehead, nose & palms on mat',
    subtitle: 'Closest moment to Allah · 3 times',
    simpleSteps: [
      'Gently place knees, palms, forehead, and nose on the mat.',
      'Keep elbows lifted slightly off the floor.',
      'Say "Subhana Rabbiyal-A’la" 3 times and make a small dua.',
    ],
  },
  6: {
    badge: 'Posture 6 · Tashahhud & Salam',
    cue: 'Sit calmly & turn right then left',
    subtitle: 'As-salamu alaykum wa rahmatullah',
    simpleSteps: [
      'Sit politely on your mat with hands resting on your thighs.',
      'Recite Tashahhud and send Salawat upon Prophet Muhammad ﷺ.',
      'Turn right, then left, saying "As-salamu alaykum wa rahmatullah".',
    ],
  },
};

const POSTURE_META = SALAH_POSTURE_META;

const isGirlProfile = (childName?: string, childAvatar?: string): boolean => {
  const combined = `${childName || ''} ${childAvatar || ''}`.toLowerCase();
  return (
    combined.includes('ayla') ||
    combined.includes('amira') ||
    combined.includes('fatima') ||
    combined.includes('maryam') ||
    combined.includes('zainab') ||
    combined.includes('girl')
  );
};

export const SalahPostureGuide: React.FC<SalahPostureGuideProps> = ({
  step,
  title,
  childName,
  childAvatar,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const clampedStep = Math.max(1, Math.min(6, step));
  const meta = POSTURE_META[clampedStep] || POSTURE_META[1];
  const isGirl = isGirlProfile(childName, childAvatar);

  // Palette adapts gently for Ayla (warm rose/gold hijab & dress) vs Ayaan (emerald vest & white topi)
  const outfitPrimary = isGirl ? '#BE185D' : '#15803D';
  const outfitSecondary = isGirl ? '#F472B6' : '#0F3D23';
  const headWear = isGirl ? '#FDF2F8' : '#FFFBEB';
  const headWearTrim = isGirl ? '#F59E0B' : '#D97706';
  const skin = '#F6C69F';

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-[#DFB958]/55 bg-gradient-to-b from-[#0E3F24] via-[#14532D] to-[#0B2E1B] shadow-md"
      aria-label={`${title} posture illustration`}
    >
      {/* Subtle sunlit mosque silhouette & arch */}
      <svg
        viewBox="0 0 360 220"
        className="w-full h-[218px] block select-none"
        role="img"
        aria-label={`Visual posture guide for ${title}`}
      >
        <defs>
          <radialGradient id="salahSunGlow" cx="50%" cy="28%" r="58%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#22C55E" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#072215" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="salahArchGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B6B3D" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0D3B21" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="salahRugGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0F4D2A" />
            <stop offset="50%" stopColor="#166534" />
            <stop offset="100%" stopColor="#0F4D2A" />
          </linearGradient>
        </defs>

        {/* Warm sky/dome glow */}
        <rect width="360" height="220" fill="url(#salahArchGrad)" />
        <rect width="360" height="220" fill="url(#salahSunGlow)" />

        {/* Ornamental Mihrab Arch */}
        <path
          d="M72 200 L72 92 Q72 34 180 20 Q288 34 288 92 L288 200 Z"
          fill="#0B331E"
          fillOpacity="0.55"
          stroke="#FDE68A"
          strokeOpacity="0.32"
          strokeWidth="2"
        />

        {/* Soft hanging mosque lanterns */}
        <line x1="108" y1="0" x2="108" y2="38" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="102" y="38" width="12" height="16" rx="5" fill="#FDE047" fillOpacity="0.85" />
        <line x1="252" y1="0" x2="252" y2="38" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="246" y="38" width="12" height="16" rx="5" fill="#FDE047" fillOpacity="0.85" />

        {/* Soft floor & Emerald-Gold Prayer Mat (Sajjadah) */}
        <rect x="0" y="178" width="360" height="42" fill="#082415" />
        <path
          d="M66 196 L94 176 L266 176 L294 196 Z"
          fill="url(#salahRugGrad)"
          stroke="#F5B921"
          strokeWidth="2.2"
        />
        <path
          d="M84 192 L106 180 L254 180 L276 192 Z"
          fill="none"
          stroke="#FEF08A"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Animated Posture Character */}
        <AnimatePresence mode="wait">
          <motion.g
            key={clampedStep}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {/* STEP 1: Niyyah (Standing Calmly) */}
            {clampedStep === 1 && (
              <g>
                {/* Heart glow */}
                <circle cx="180" cy="110" r="18" fill="#FDE047" fillOpacity="0.22" />
                {/* Feet */}
                <ellipse cx="171" cy="184" rx="8" ry="4" fill="#1F2937" />
                <ellipse cx="189" cy="184" rx="8" ry="4" fill="#1F2937" />
                {/* Lower garment / trousers */}
                <rect x="166" y="138" width="28" height="44" rx="10" fill={outfitSecondary} />
                {/* Torso */}
                <rect x="161" y="94" width="38" height="50" rx="16" fill={outfitPrimary} />
                {/* Arms resting gently at sides */}
                <rect x="150" y="99" width="11" height="40" rx="5.5" fill={outfitPrimary} />
                <rect x="199" y="99" width="11" height="40" rx="5.5" fill={outfitPrimary} />
                <circle cx="155" cy="141" r="5" fill={skin} />
                <circle cx="205" cy="141" r="5" fill={skin} />
                {/* Head + Topi/Hijab */}
                {isGirl && (
                  <path
                    d="M158 76 Q180 48 202 76 L206 106 Q180 112 154 106 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
                <circle cx="180" cy="76" r="18" fill={skin} />
                {!isGirl && (
                  <path
                    d="M163 72 Q180 54 197 72 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.6"
                  />
                )}
                {/* Calm smile */}
                <circle cx="174" cy="75" r="2" fill="#1E293B" />
                <circle cx="186" cy="75" r="2" fill="#1E293B" />
                <path d="M175 83 Q180 87 185 83" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                {/* Gentle sparkle above heart */}
                <circle cx="180" cy="112" r="4" fill="#FDE047" />
              </g>
            )}

            {/* STEP 2: Takbiratul Ihram (Both Hands Raised) */}
            {clampedStep === 2 && (
              <g>
                {/* Feet */}
                <ellipse cx="171" cy="184" rx="8" ry="4" fill="#1F2937" />
                <ellipse cx="189" cy="184" rx="8" ry="4" fill="#1F2937" />
                {/* Lower garment */}
                <rect x="166" y="138" width="28" height="44" rx="10" fill={outfitSecondary} />
                {/* Torso */}
                <rect x="161" y="94" width="38" height="50" rx="16" fill={outfitPrimary} />
                {/* Raised Arms to Ears */}
                <path
                  d="M163 102 Q145 96 146 76"
                  stroke={outfitPrimary}
                  strokeWidth="11"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M197 102 Q215 96 214 76"
                  stroke={outfitPrimary}
                  strokeWidth="11"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Open Palms */}
                <ellipse cx="145" cy="72" rx="6" ry="8" fill={skin} stroke="#F59E0B" strokeWidth="1.2" />
                <ellipse cx="215" cy="72" rx="6" ry="8" fill={skin} stroke="#F59E0B" strokeWidth="1.2" />
                {/* Upward golden motion arcs */}
                <path d="M134 86 Q130 74 136 62" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 3" fill="none" />
                <path d="M226 86 Q230 74 224 62" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 3" fill="none" />
                {/* Head + Topi/Hijab */}
                {isGirl && (
                  <path
                    d="M158 76 Q180 48 202 76 L206 104 Q180 110 154 104 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
                <circle cx="180" cy="76" r="18" fill={skin} />
                {!isGirl && (
                  <path
                    d="M163 72 Q180 54 197 72 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.6"
                  />
                )}
                <circle cx="174" cy="75" r="2" fill="#1E293B" />
                <circle cx="186" cy="75" r="2" fill="#1E293B" />
                <path d="M175 83 Q180 87 185 83" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </g>
            )}

            {/* STEP 3: Qiyam (Right Hand Folded Over Left on Chest) */}
            {clampedStep === 3 && (
              <g>
                <ellipse cx="171" cy="184" rx="8" ry="4" fill="#1F2937" />
                <ellipse cx="189" cy="184" rx="8" ry="4" fill="#1F2937" />
                <rect x="166" y="138" width="28" height="44" rx="10" fill={outfitSecondary} />
                <rect x="161" y="94" width="38" height="50" rx="16" fill={outfitPrimary} />
                {/* Folded arms across chest */}
                <path
                  d="M161 102 Q152 114 176 116"
                  stroke={outfitPrimary}
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M199 102 Q208 114 182 115"
                  stroke={outfitPrimary}
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Right hand gently over left */}
                <rect x="169" y="110" width="22" height="10" rx="5" fill={skin} stroke="#D97706" strokeWidth="1.2" />
                {/* Head */}
                {isGirl && (
                  <path
                    d="M158 76 Q180 48 202 76 L206 105 Q180 111 154 105 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
                <circle cx="180" cy="76" r="18" fill={skin} />
                {!isGirl && (
                  <path
                    d="M163 72 Q180 54 197 72 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.6"
                  />
                )}
                <circle cx="174" cy="76" r="2" fill="#1E293B" />
                <circle cx="186" cy="76" r="2" fill="#1E293B" />
                <path d="M175 83 Q180 86 185 83" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </g>
            )}

            {/* STEP 4: Ruku (Side-Profile Straight-Back Bow, Hands on Knees) */}
            {clampedStep === 4 && (
              <g>
                {/* Straight-back guide line */}
                <line x1="126" y1="88" x2="210" y2="88" stroke="#FDE047" strokeWidth="2" strokeDasharray="5 4" strokeOpacity="0.85" />
                {/* Feet */}
                <ellipse cx="204" cy="184" rx="12" ry="4.5" fill="#1F2937" />
                {/* Straight legs */}
                <rect x="193" y="114" width="20" height="68" rx="9" fill={outfitSecondary} />
                {/* Straight horizontal torso */}
                <rect x="136" y="96" width="76" height="28" rx="14" fill={outfitPrimary} />
                {/* Arm reaching down to knee */}
                <path
                  d="M152 114 L196 144"
                  stroke={outfitPrimary}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <circle cx="198" cy="146" r="6" fill={skin} stroke="#F59E0B" strokeWidth="1.3" />
                {/* Head aligned straight with back */}
                {isGirl && (
                  <circle cx="128" cy="108" r="20" fill={headWear} stroke={headWearTrim} strokeWidth="1.5" />
                )}
                <circle cx="126" cy="110" r="16" fill={skin} />
                {!isGirl && (
                  <path
                    d="M120 94 Q138 96 139 114 L126 106 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
                <circle cx="120" cy="112" r="2" fill="#1E293B" />
              </g>
            )}

            {/* STEP 5: Sujud (Prostration on Prayer Mat) */}
            {clampedStep === 5 && (
              <g>
                {/* Golden halo of closeness */}
                <ellipse cx="140" cy="176" rx="44" ry="12" fill="#FDE047" fillOpacity="0.22" />
                {/* Toes & lower legs */}
                <path
                  d="M214 182 L248 182"
                  stroke={outfitSecondary}
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <ellipse cx="252" cy="178" rx="5" ry="7" fill="#1F2937" />
                {/* Thighs & knees on mat */}
                <path
                  d="M210 180 L204 140"
                  stroke={outfitSecondary}
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                {/* Sloped back into Sujud */}
                <path
                  d="M204 136 Q172 132 146 164"
                  stroke={outfitPrimary}
                  strokeWidth="26"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Arms & palms resting flat beside head */}
                <path
                  d="M164 152 L148 179"
                  stroke={outfitPrimary}
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <ellipse cx="145" cy="182" rx="9" ry="4" fill={skin} stroke="#F59E0B" strokeWidth="1.2" />
                {/* Head gently touching mat */}
                {isGirl && (
                  <circle cx="136" cy="164" r="18" fill={headWear} stroke={headWearTrim} strokeWidth="1.5" />
                )}
                <circle cx="132" cy="168" r="15" fill={skin} />
                {!isGirl && (
                  <path
                    d="M132 153 Q146 155 147 169 L136 164 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
              </g>
            )}

            {/* STEP 6: Tashahhud & Taslim (Sitting Calmly + Peace Left/Right) */}
            {clampedStep === 6 && (
              <g>
                {/* Folded legs seated on prayer mat */}
                <ellipse cx="180" cy="176" rx="34" ry="13" fill={outfitSecondary} />
                {/* Seated Torso */}
                <rect x="160" y="114" width="40" height="54" rx="16" fill={outfitPrimary} />
                {/* Hands resting calmly on thighs */}
                <path d="M162 126 Q150 144 166 160" stroke={outfitPrimary} strokeWidth="10" strokeLinecap="round" fill="none" />
                <path d="M198 126 Q210 144 194 160" stroke={outfitPrimary} strokeWidth="10" strokeLinecap="round" fill="none" />
                <circle cx="166" cy="162" r="5.5" fill={skin} />
                <circle cx="194" cy="162" r="5.5" fill={skin} />
                {/* Gentle Salam right/left golden arrows */}
                <path d="M148 92 L134 92 M139 87 L134 92 L139 97" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M212 92 L226 92 M221 87 L226 92 L221 97" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                {/* Head */}
                {isGirl && (
                  <path
                    d="M158 94 Q180 66 202 94 L206 124 Q180 130 154 124 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.5"
                  />
                )}
                <circle cx="180" cy="94" r="18" fill={skin} />
                {!isGirl && (
                  <path
                    d="M163 90 Q180 72 197 90 Z"
                    fill={headWear}
                    stroke={headWearTrim}
                    strokeWidth="1.6"
                  />
                )}
                <circle cx="174" cy="93" r="2" fill="#1E293B" />
                <circle cx="186" cy="93" r="2" fill="#1E293B" />
                <path d="M174 101 Q180 106 186 101" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </g>
            )}
          </motion.g>
        </AnimatePresence>
      </svg>

      {/* Top-left Posture Pill */}
      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#072215]/80 border border-[#FDE68A]/50 backdrop-blur-xs text-[#FDE68A] text-[11px] font-extrabold">
        {meta.badge}
      </div>

      {/* Bottom-left Posture Cue */}
      <div className="absolute bottom-3 left-3 right-28 pointer-events-none">
        <p className="text-xs font-extrabold text-white drop-shadow-xs leading-tight">
          {meta.cue}
        </p>
        <p className="text-[11px] font-semibold text-emerald-100/90 leading-snug">
          {meta.subtitle}
        </p>
      </div>
    </div>
  );
};
