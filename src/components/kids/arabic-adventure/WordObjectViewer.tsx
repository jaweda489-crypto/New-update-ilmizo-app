import React, { useMemo, useRef, useState } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  getWorldConfig,
  type ArabicAdventureWord,
  type WordObjectKind,
} from '../../../data/arabicWordAdventureData';
import { getArabic3DObjectImageUrl } from './arabicAdventureMedia';
import { playTactileObjectSound } from './tactileObjectSound';
import { triggerLightHaptic } from '../../../services/hapticsService';

interface WordObjectIllustrationProps {
  kind: WordObjectKind;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Multi-layered 3D-shaded vector illustration for all 100 beginner Arabic words.
 * Uses rich radial/linear gradients, specular highlights, and rounded Pixar-inspired shapes
 * so every object feels tactile, warm, consistent, and 100% offline without raw emoji fallbacks.
 */
export const WordObjectIllustration: React.FC<WordObjectIllustrationProps> = ({
  kind,
  size = 'lg',
}) => {
  const uid = useMemo(() => `wo_${kind}_${size}`, [kind, size]);
  const dim =
    size === 'sm' ? 'w-14 h-14' : size === 'md' ? 'w-20 h-20' : 'w-40 h-40 sm:w-44 sm:h-44';

  const renderShape = () => {
    switch (kind) {
      case 'book':
      case 'quran':
      case 'notebook': {
        const coverA = kind === 'quran' ? '#14532D' : kind === 'notebook' ? '#2563EB' : '#059669';
        const coverB = kind === 'quran' ? '#064E3B' : kind === 'notebook' ? '#1D4ED8' : '#047857';
        const accent = kind === 'quran' ? '#F5C542' : '#FDE68A';
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}_c`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={coverA} />
                <stop offset="100%" stopColor={coverB} />
              </linearGradient>
              <linearGradient id={`${uid}_p`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF7" />
                <stop offset="100%" stopColor="#F3E8D0" />
              </linearGradient>
            </defs>
            {/* Open 3D Book Shadow Base */}
            <rect x="20" y="34" width="120" height="86" rx="14" fill={`url(#${uid}_c)`} />
            {/* Left & Right Curved Pages */}
            <path d="M28 40 Q54 32 80 42 L80 112 Q54 102 28 110 Z" fill={`url(#${uid}_p)`} />
            <path d="M132 40 Q106 32 80 42 L80 112 Q106 102 132 110 Z" fill={`url(#${uid}_p)`} />
            {/* Center Spine Crease */}
            <line x1="80" y1="42" x2="80" y2="112" stroke="#D4B475" strokeWidth="2.5" />
            {/* Gold Bookmark Ribbon */}
            <path d="M76 42 L84 42 L84 126 L80 120 L76 126 Z" fill={accent} />
            {/* Decorative Lines / Medallion */}
            {kind === 'quran' ? (
              <>
                <circle cx="54" cy="74" r="14" fill="none" stroke="#D97706" strokeWidth="2.5" />
                <circle cx="106" cy="74" r="14" fill="none" stroke="#D97706" strokeWidth="2.5" />
                <path d="M54 64 L57 71 L64 74 L57 77 L54 84 L51 77 L44 74 L51 71 Z" fill="#F59E0B" />
                <path d="M106 64 L109 71 L116 74 L109 77 L106 84 L103 77 L96 74 L103 71 Z" fill="#F59E0B" />
              </>
            ) : (
              <>
                <rect x="38" y="56" width="32" height="4" rx="2" fill="#CBD5E1" />
                <rect x="38" y="68" width="28" height="4" rx="2" fill="#CBD5E1" />
                <rect x="38" y="80" width="30" height="4" rx="2" fill="#CBD5E1" />
                <rect x="90" y="56" width="32" height="4" rx="2" fill="#CBD5E1" />
                <rect x="90" y="68" width="26" height="4" rx="2" fill="#CBD5E1" />
                <rect x="90" y="80" width="30" height="4" rx="2" fill="#CBD5E1" />
              </>
            )}
          </g>
        );
      }

      case 'pen':
      case 'ruler':
      case 'eraser': {
        if (kind === 'ruler') {
          return (
            <g transform="rotate(-18 80 80)">
              <rect x="24" y="60" width="112" height="36" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <rect x="28" y="64" width="104" height="10" rx="4" fill="#FDE68A" opacity="0.55" />
              {[36, 50, 64, 78, 92, 106, 120].map((x, idx) => (
                <line key={x} x1={x} y1="60" x2={x} y2={idx % 2 === 0 ? 78 : 71} stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
              ))}
            </g>
          );
        }
        if (kind === 'eraser') {
          return (
            <g transform="rotate(-14 80 80)">
              <rect x="32" y="54" width="96" height="50" rx="12" fill="#FB7185" />
              <rect x="82" y="54" width="46" height="50" rx="10" fill="#38BDF8" />
              <rect x="38" y="60" width="84" height="12" rx="6" fill="#FFFFFF" opacity="0.35" />
            </g>
          );
        }
        return (
          <g transform="rotate(-32 80 80)">
            <defs>
              <linearGradient id={`${uid}_pen`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="50%" stopColor="#059669" />
                <stop offset="100%" stopColor="#065F46" />
              </linearGradient>
            </defs>
            <rect x="30" y="66" width="86" height="24" rx="12" fill={`url(#${uid}_pen)`} />
            <rect x="36" y="70" width="70" height="6" rx="3" fill="#A7F3D0" opacity="0.55" />
            <polygon points="116,66 142,78 116,90" fill="#FDE68A" />
            <polygon points="134,74 142,78 134,82" fill="#1E293B" />
            <rect x="20" y="66" width="16" height="24" rx="6" fill="#F59E0B" />
          </g>
        );
      }

      case 'house':
      case 'school':
      case 'masjid':
      case 'kaaba':
      case 'minaret': {
        if (kind === 'kaaba') {
          return (
            <g>
              <defs>
                <linearGradient id={`${uid}_k`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#262626" />
                  <stop offset="100%" stopColor="#0A0A0A" />
                </linearGradient>
              </defs>
              <polygon points="80,26 134,48 134,116 80,136 26,116 26,48" fill={`url(#${uid}_k)`} />
              <polygon points="80,26 134,48 80,68 26,48" fill="#3F3F46" />
              <polygon points="26,64 80,84 134,64 134,76 80,96 26,76" fill="#F5C542" />
              <rect x="96" y="88" width="16" height="32" rx="3" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />
            </g>
          );
        }
        if (kind === 'masjid' || kind === 'minaret') {
          return (
            <g>
              <defs>
                <linearGradient id={`${uid}_dome`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
              </defs>
              {/* Golden Spire */}
              <line x1="80" y1="18" x2="80" y2="38" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
              <circle cx="80" cy="20" r="6" fill="#FBBF24" />
              {/* Dome */}
              <path d="M40 78 C40 42 120 42 120 78 Z" fill={`url(#${uid}_dome)`} />
              {/* Left & Right Minarets */}
              <rect x="22" y="48" width="14" height="78" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <path d="M20 50 L29 34 L38 50 Z" fill="#F59E0B" />
              <rect x="124" y="48" width="14" height="78" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <path d="M122 50 L131 34 L140 50 Z" fill="#F59E0B" />
              {/* Masjid Base */}
              <rect x="34" y="76" width="92" height="50" rx="10" fill="#FFFDF7" stroke="#E2E8F0" strokeWidth="2" />
              {/* Arch Door */}
              <path d="M66 126 L66 98 C66 86 94 86 94 98 L94 126 Z" fill="#14532D" />
              <path d="M72 126 L72 100 C72 93 88 93 88 100 L88 126 Z" fill="#F5C542" opacity="0.85" />
            </g>
          );
        }
        const roofColor = kind === 'school' ? '#0284C7' : '#EA580C';
        return (
          <g>
            <polygon points="80,26 138,70 22,70" fill={roofColor} />
            <rect x="34" y="68" width="92" height="58" rx="10" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2.5" />
            <path d="M68 126 L68 94 C68 86 92 86 92 94 L92 126 Z" fill="#B45309" />
            <circle cx="86" cy="108" r="2.8" fill="#FDE68A" />
            <rect x="44" y="82" width="18" height="18" rx="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="98" y="82" width="18" height="18" rx="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        );
      }

      case 'door':
      case 'window': {
        if (kind === 'window') {
          return (
            <g>
              <rect x="34" y="30" width="92" height="98" rx="14" fill="#B45309" />
              <rect x="44" y="40" width="72" height="78" rx="8" fill="#7DD3FC" />
              <circle cx="96" cy="58" r="10" fill="#FDE047" />
              <line x1="80" y1="40" x2="80" y2="118" stroke="#B45309" strokeWidth="6" />
              <line x1="44" y1="79" x2="116" y2="79" stroke="#B45309" strokeWidth="6" />
            </g>
          );
        }
        return (
          <g>
            <rect x="44" y="24" width="72" height="112" rx="14" fill="#92400E" />
            <rect x="52" y="34" width="56" height="96" rx="10" fill="#D97706" />
            <rect x="60" y="44" width="40" height="32" rx="6" fill="#B45309" opacity="0.5" />
            <rect x="60" y="84" width="40" height="36" rx="6" fill="#B45309" opacity="0.5" />
            <circle cx="96" cy="84" r="5" fill="#FDE047" />
          </g>
        );
      }

      case 'water':
      case 'rain':
      case 'wudu':
      case 'river':
      case 'sea': {
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}_w`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="55%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </radialGradient>
            </defs>
            {kind === 'sea' || kind === 'river' ? (
              <>
                <rect x="22" y="44" width="116" height="76" rx="22" fill={`url(#${uid}_w)`} />
                <path d="M28 74 Q50 60 72 74 T116 74 T134 74" fill="none" stroke="#E0F2FE" strokeWidth="6" strokeLinecap="round" />
                <path d="M28 96 Q50 82 72 96 T116 96 T134 96" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
              </>
            ) : (
              <>
                <path d="M80 22 C80 22 122 68 122 96 C122 119 103 136 80 136 C57 136 38 119 38 96 C38 68 80 22 80 22 Z" fill={`url(#${uid}_w)`} />
                <ellipse cx="66" cy="84" rx="10" ry="18" fill="#FFFFFF" opacity="0.55" transform="rotate(-16 66 84)" />
                {(kind === 'rain' || kind === 'wudu') && (
                  <>
                    <circle cx="42" cy="48" r="8" fill="#7DD3FC" />
                    <circle cx="118" cy="54" r="7" fill="#7DD3FC" />
                  </>
                )}
              </>
            )}
          </g>
        );
      }

      case 'sun':
      case 'day':
      case 'light': {
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}_sun`} cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="60%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#EA580C" />
              </radialGradient>
            </defs>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="80"
                y1="80"
                x2={80 + Math.cos((deg * Math.PI) / 180) * 62}
                y2={80 + Math.sin((deg * Math.PI) / 180) * 62}
                stroke="#F59E0B"
                strokeWidth="9"
                strokeLinecap="round"
              />
            ))}
            <circle cx="80" cy="80" r="38" fill={`url(#${uid}_sun)`} />
            <circle cx="67" cy="74" r="4" fill="#78350F" />
            <circle cx="93" cy="74" r="4" fill="#78350F" />
            <path d="M68 89 Q80 99 92 89" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      }

      case 'moon':
      case 'crescent':
      case 'night': {
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}_m`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            {kind === 'night' && (
              <circle cx="80" cy="80" r="58" fill="#1E293B" />
            )}
            <path
              d="M98 30 C66 30 42 54 42 84 C42 114 66 134 98 130 C76 124 68 104 68 82 C68 60 78 40 98 30 Z"
              fill={`url(#${uid}_m)`}
            />
            <polygon points="112,48 115,56 124,56 117,61 119,69 112,64 105,69 107,61 100,56 109,56" fill="#FDE047" />
            <circle cx="118" cy="90" r="4" fill="#FEF08A" />
          </g>
        );
      }

      case 'star':
      case 'blessing':
      case 'truth': {
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}_st`} cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FEF9C3" />
                <stop offset="55%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#D97706" />
              </radialGradient>
            </defs>
            <polygon
              points="80,20 97,58 138,62 107,89 116,130 80,108 44,130 53,89 22,62 63,58"
              fill={`url(#${uid}_st)`}
              stroke="#B45309"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="69" cy="76" r="3.5" fill="#78350F" />
            <circle cx="91" cy="76" r="3.5" fill="#78350F" />
            <path d="M71 88 Q80 95 89 88" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      }

      case 'apple':
      case 'pomegranate':
      case 'orange': {
        const c1 = kind === 'orange' ? '#FDBA74' : kind === 'pomegranate' ? '#FDA4AF' : '#FCA5A5';
        const c2 = kind === 'orange' ? '#EA580C' : kind === 'pomegranate' ? '#9F1239' : '#DC2626';
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}_fr`} cx="35%" cy="32%" r="68%">
                <stop offset="0%" stopColor={c1} />
                <stop offset="55%" stopColor={c2} />
                <stop offset="100%" stopColor="#7F1D1D" />
              </radialGradient>
            </defs>
            <path d="M80 42 C60 28 32 46 34 80 C36 114 60 132 80 126 C100 132 124 114 126 80 C128 46 100 28 80 42 Z" fill={`url(#${uid}_fr)`} />
            <ellipse cx="58" cy="68" rx="10" ry="18" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 58 68)" />
            <path d="M80 42 Q82 24 90 20" fill="none" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <path d="M86 34 C98 22 114 28 110 42 C100 46 90 42 86 34 Z" fill="#22C55E" />
          </g>
        );
      }

      case 'banana': {
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}_bn`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="60%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#CA8A04" />
              </linearGradient>
            </defs>
            <path
              d="M34 106 C58 134 114 120 128 54 C130 44 122 36 114 42 C104 82 70 100 38 92 C28 90 28 100 34 106 Z"
              fill={`url(#${uid}_bn)`}
              stroke="#A16207"
              strokeWidth="2.5"
            />
            <rect x="116" y="34" width="10" height="10" rx="3" fill="#78350F" />
          </g>
        );
      }

      case 'grapes': {
        const coords = [
          [66, 56], [80, 56], [94, 56],
          [59, 72], [73, 72], [87, 72], [101, 72],
          [66, 88], [80, 88], [94, 88],
          [73, 104], [87, 104],
          [80, 118],
        ];
        return (
          <g>
            <path d="M80 44 L80 24" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <path d="M80 34 C96 22 112 28 106 42 C96 46 86 42 80 34 Z" fill="#22C55E" />
            {coords.map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="11" fill="#7C3AED" stroke="#5B21B6" strokeWidth="1.5" />
                <circle cx={cx - 3} cy={cy - 3} r="3" fill="#DDD6FE" opacity="0.65" />
              </g>
            ))}
          </g>
        );
      }

      case 'dates':
      case 'bread':
      case 'honey':
      case 'milk':
      case 'cup':
      case 'plate':
      case 'rice': {
        if (kind === 'milk' || kind === 'cup') {
          return (
            <g>
              <path d="M48 38 L112 38 L104 126 C103 132 98 134 92 134 L68 134 C62 134 57 132 56 126 Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="3" />
              <path d="M52 56 L108 56 L102 124 L58 124 Z" fill="#FFFFFF" />
              <ellipse cx="80" cy="56" rx="28" ry="6" fill="#F8FAFC" />
              {kind === 'cup' && (
                <path d="M108 58 C128 58 128 96 106 96" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
              )}
            </g>
          );
        }
        if (kind === 'honey') {
          return (
            <g>
              <rect x="44" y="48" width="72" height="78" rx="24" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
              <rect x="52" y="34" width="56" height="18" rx="6" fill="#92400E" />
              <ellipse cx="64" cy="78" rx="8" ry="18" fill="#FEF08A" opacity="0.55" />
              <rect x="56" y="76" width="48" height="26" rx="8" fill="#FFFBEB" />
              <circle cx="80" cy="89" r="6" fill="#D97706" />
            </g>
          );
        }
        if (kind === 'plate' || kind === 'rice') {
          return (
            <g>
              <ellipse cx="80" cy="92" rx="56" ry="30" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
              <ellipse cx="80" cy="90" rx="40" ry="20" fill="#FFFFFF" />
              {kind === 'rice' && (
                <path d="M44 88 C52 52 108 52 116 88 Z" fill="#FFFDF7" stroke="#E2E8F0" strokeWidth="2" />
              )}
            </g>
          );
        }
        return (
          <g>
            <ellipse cx="64" cy="82" rx="24" ry="16" fill="#92400E" transform="rotate(-16 64 82)" />
            <ellipse cx="96" cy="88" rx="26" ry="17" fill="#B45309" transform="rotate(14 96 88)" />
            <ellipse cx="78" cy="102" rx="24" ry="15" fill="#78350F" />
            <ellipse cx="60" cy="78" rx="8" ry="4" fill="#FDE68A" opacity="0.4" />
          </g>
        );
      }

      case 'cat':
      case 'dog':
      case 'lion':
      case 'elephant':
      case 'bird':
      case 'fish':
      case 'horse':
      case 'camel':
      case 'bee':
      case 'butterfly': {
        if (kind === 'bee') {
          return (
            <g>
              <ellipse cx="66" cy="54" rx="18" ry="12" fill="#E0F2FE" opacity="0.9" transform="rotate(-24 66 54)" />
              <ellipse cx="96" cy="54" rx="18" ry="12" fill="#E0F2FE" opacity="0.9" transform="rotate(24 96 54)" />
              <ellipse cx="80" cy="86" rx="40" ry="28" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
              <rect x="64" y="60" width="12" height="52" rx="4" fill="#1E293B" />
              <rect x="86" y="60" width="12" height="52" rx="4" fill="#1E293B" />
              <circle cx="52" cy="80" r="4" fill="#1E293B" />
              <path d="M48 92 Q54 97 60 92" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        }
        if (kind === 'butterfly') {
          return (
            <g>
              <ellipse cx="50" cy="66" rx="28" ry="22" fill="#EC4899" />
              <ellipse cx="110" cy="66" rx="28" ry="22" fill="#EC4899" />
              <ellipse cx="56" cy="100" rx="20" ry="18" fill="#F59E0B" />
              <ellipse cx="104" cy="100" rx="20" ry="18" fill="#F59E0B" />
              <circle cx="48" cy="64" r="8" fill="#FEF08A" />
              <circle cx="112" cy="64" r="8" fill="#FEF08A" />
              <rect x="74" y="48" width="12" height="68" rx="6" fill="#1E293B" />
              <path d="M76 48 Q66 30 58 34" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              <path d="M84 48 Q94 30 102 34" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        }
        if (kind === 'fish') {
          return (
            <g>
              <polygon points="114,80 142,56 142,104" fill="#0284C7" />
              <ellipse cx="74" cy="80" rx="46" ry="30" fill="#38BDF8" />
              <ellipse cx="74" cy="70" rx="34" ry="14" fill="#7DD3FC" opacity="0.6" />
              <circle cx="46" cy="74" r="6" fill="#FFFFFF" />
              <circle cx="44" cy="74" r="3" fill="#0F172A" />
              <path d="M40 90 Q50 96 58 90" fill="none" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        }
        if (kind === 'bird') {
          return (
            <g>
              <ellipse cx="78" cy="88" rx="40" ry="30" fill="#0EA5E9" />
              <circle cx="56" cy="66" r="22" fill="#38BDF8" />
              <polygon points="34,66 18,72 34,78" fill="#F59E0B" />
              <ellipse cx="86" cy="88" rx="22" ry="14" fill="#0284C7" transform="rotate(-14 86 88)" />
              <circle cx="48" cy="62" r="4.5" fill="#0F172A" />
              <circle cx="47" cy="60.5" r="1.5" fill="#FFFFFF" />
            </g>
          );
        }
        if (kind === 'elephant') {
          return (
            <g>
              <ellipse cx="38" cy="76" rx="22" ry="30" fill="#94A3B8" />
              <ellipse cx="122" cy="76" rx="22" ry="30" fill="#94A3B8" />
              <ellipse cx="40" cy="76" rx="13" ry="20" fill="#FDA4AF" opacity="0.55" />
              <ellipse cx="120" cy="76" rx="13" ry="20" fill="#FDA4AF" opacity="0.55" />
              <circle cx="80" cy="74" r="36" fill="#CBD5E1" />
              <path d="M72 88 C72 118 86 128 96 118 C100 112 94 106 88 110 C84 112 84 96 86 88 Z" fill="#94A3B8" />
              <circle cx="66" cy="68" r="4.5" fill="#0F172A" />
              <circle cx="94" cy="68" r="4.5" fill="#0F172A" />
            </g>
          );
        }
        const fur =
          kind === 'lion'
            ? '#F59E0B'
            : kind === 'cat'
            ? '#FB923C'
            : kind === 'camel'
            ? '#D97706'
            : kind === 'horse'
            ? '#92400E'
            : '#B45309';
        const inner =
          kind === 'lion' ? '#FEF08A' : kind === 'cat' ? '#FFEDD5' : '#FDE68A';
        return (
          <g>
            {kind === 'lion' && (
              <circle cx="80" cy="80" r="52" fill="#B45309" stroke="#92400E" strokeWidth="6" strokeDasharray="10 6" />
            )}
            <polygon points="44,58 36,28 66,46" fill={fur} />
            <polygon points="116,58 124,28 94,46" fill={fur} />
            <circle cx="80" cy="82" r="40" fill={fur} />
            <ellipse cx="80" cy="94" rx="20" ry="15" fill={inner} />
            <circle cx="65" cy="74" r="5" fill="#0F172A" />
            <circle cx="95" cy="74" r="5" fill="#0F172A" />
            <circle cx="63.5" cy="72.5" r="1.6" fill="#FFFFFF" />
            <circle cx="93.5" cy="72.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="80" cy="88" rx="6" ry="4" fill="#78350F" />
            <path d="M72 98 Q80 105 88 98" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      }

      case 'tree':
      case 'garden':
      case 'flower':
      case 'mountain': {
        if (kind === 'mountain') {
          return (
            <g>
              <polygon points="18,128 74,34 130,128" fill="#475569" />
              <polygon points="62,128 106,52 146,128" fill="#334155" />
              <polygon points="56,64 74,34 92,64 80,58 74,66 66,58" fill="#FFFFFF" />
            </g>
          );
        }
        if (kind === 'flower') {
          return (
            <g>
              <line x1="80" y1="88" x2="80" y2="136" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx={80 + Math.cos((deg * Math.PI) / 180) * 26}
                  cy={66 + Math.sin((deg * Math.PI) / 180) * 26}
                  r="17"
                  fill="#F43F5E"
                />
              ))}
              <circle cx="80" cy="66" r="16" fill="#FACC15" />
            </g>
          );
        }
        return (
          <g>
            <rect x="70" y="88" width="20" height="44" rx="6" fill="#92400E" />
            <circle cx="80" cy="58" r="34" fill="#16A34A" />
            <circle cx="54" cy="74" r="24" fill="#22C55E" />
            <circle cx="106" cy="74" r="24" fill="#15803D" />
            <circle cx="68" cy="54" r="6" fill="#F43F5E" />
            <circle cx="94" cy="68" r="6" fill="#F59E0B" />
          </g>
        );
      }

      case 'heart':
      case 'mercy':
      case 'peace': {
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}_ht`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FDA4AF" />
                <stop offset="60%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#9F1239" />
              </radialGradient>
            </defs>
            <path
              d="M80 128 C80 128 24 94 24 58 C24 38 40 26 56 26 C68 26 76 34 80 42 C84 34 92 26 104 26 C120 26 136 38 136 58 C136 94 80 128 80 128 Z"
              fill={`url(#${uid}_ht)`}
            />
            <ellipse cx="52" cy="52" rx="10" ry="6" fill="#FFFFFF" opacity="0.4" transform="rotate(-25 52 52)" />
          </g>
        );
      }

      case 'lantern':
      case 'lamp': {
        return (
          <g>
            <line x1="80" y1="16" x2="80" y2="34" stroke="#B45309" strokeWidth="4" />
            <path d="M56 46 Q80 28 104 46 Z" fill="#D97706" />
            <rect x="48" y="46" width="64" height="64" rx="14" fill="#FEF08A" stroke="#D97706" strokeWidth="4" />
            <circle cx="80" cy="78" r="18" fill="#F59E0B" opacity="0.7" />
            <circle cx="80" cy="78" r="9" fill="#FFFFFF" />
            <rect x="52" y="110" width="56" height="14" rx="7" fill="#B45309" />
          </g>
        );
      }

      case 'cloud':
      case 'sky':
      case 'wind': {
        return (
          <g>
            <circle cx="56" cy="84" r="24" fill="#E0F2FE" />
            <circle cx="84" cy="70" r="30" fill="#FFFFFF" />
            <circle cx="110" cy="86" r="22" fill="#E0F2FE" />
            <rect x="48" y="84" width="68" height="24" rx="12" fill="#FFFFFF" />
            {kind === 'wind' && (
              <>
                <path d="M36 118 Q76 112 114 118" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
                <path d="M50 130 Q84 124 122 130" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        );
      }

      case 'chair':
      case 'table':
      case 'desk':
      case 'bed': {
        if (kind === 'bed') {
          return (
            <g>
              <rect x="24" y="64" width="112" height="44" rx="12" fill="#3B82F6" />
              <rect x="24" y="44" width="18" height="78" rx="6" fill="#92400E" />
              <rect x="118" y="64" width="18" height="58" rx="6" fill="#92400E" />
              <rect x="44" y="54" width="32" height="18" rx="8" fill="#FFFFFF" />
              <rect x="42" y="74" width="76" height="28" rx="8" fill="#93C5FD" />
            </g>
          );
        }
        return (
          <g>
            <rect x="30" y="54" width="100" height="18" rx="8" fill="#B45309" />
            <rect x="40" y="72" width="12" height="52" rx="5" fill="#92400E" />
            <rect x="108" y="72" width="12" height="52" rx="5" fill="#92400E" />
            {kind === 'chair' && (
              <rect x="40" y="26" width="14" height="32" rx="6" fill="#D97706" />
            )}
          </g>
        );
      }

      case 'clock': {
        return (
          <g>
            <circle cx="80" cy="80" r="48" fill="#0F766E" />
            <circle cx="80" cy="80" r="39" fill="#FFFDF7" />
            <line x1="80" y1="80" x2="80" y2="54" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <line x1="80" y1="80" x2="102" y2="86" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
            <circle cx="80" cy="80" r="5" fill="#0F766E" />
          </g>
        );
      }

      case 'key': {
        return (
          <g transform="rotate(-24 80 80)">
            <circle cx="52" cy="80" r="24" fill="none" stroke="#F59E0B" strokeWidth="12" />
            <rect x="74" y="73" width="58" height="14" rx="6" fill="#F59E0B" />
            <rect x="102" y="87" width="10" height="16" rx="4" fill="#D97706" />
            <rect x="118" y="87" width="10" height="12" rx="4" fill="#D97706" />
          </g>
        );
      }

      case 'tasbih': {
        const beads = Array.from({ length: 12 }, (_, idx) => {
          const angle = (idx / 12) * Math.PI * 2;
          return {
            x: 80 + Math.cos(angle) * 38,
            y: 78 + Math.sin(angle) * 38,
          };
        });
        return (
          <g>
            <circle cx="80" cy="78" r="38" fill="none" stroke="#D97706" strokeWidth="3" />
            {beads.map((b, i) => (
              <circle key={i} cx={b.x} cy={b.y} r="9" fill={i % 2 === 0 ? '#15803D' : '#22C55E'} stroke="#052E16" strokeWidth="1.5" />
            ))}
            <rect x="75" y="114" width="10" height="22" rx="5" fill="#F59E0B" />
          </g>
        );
      }

      case 'prayer_mat':
      case 'carpet': {
        return (
          <g>
            <rect x="40" y="24" width="80" height="112" rx="12" fill="#14532D" stroke="#F5C542" strokeWidth="4" />
            <path d="M56 120 L56 64 C56 44 104 44 104 64 L104 120 Z" fill="#166534" stroke="#FDE68A" strokeWidth="2.5" />
            <circle cx="80" cy="78" r="10" fill="#F5C542" />
          </g>
        );
      }

      case 'earth': {
        return (
          <g>
            <circle cx="80" cy="80" r="48" fill="#0284C7" />
            <path d="M52 54 C64 46 82 54 78 68 C74 82 56 86 48 74 Z" fill="#22C55E" />
            <path d="M90 64 C104 60 116 74 110 92 C102 108 86 104 86 88 Z" fill="#16A34A" />
            <ellipse cx="64" cy="54" rx="14" ry="8" fill="#FFFFFF" opacity="0.25" transform="rotate(-24 64 54)" />
          </g>
        );
      }

      default: {
        // Family, Body, Classroom, Dua/Salah/Knowledge warm illustrated emblem medallion
        const paletteMap: Partial<Record<WordObjectKind, [string, string, string]>> = {
          father: ['#0F766E', '#14B8A6', 'اب'],
          mother: ['#BE185D', '#F472B6', 'ام'],
          brother: ['#1D4ED8', '#60A5FA', 'اخ'],
          sister: ['#7E22CE', '#C084FC', 'اخت'],
          grandfather: ['#0F766E', '#5EEAD4', 'جد'],
          grandmother: ['#9D174D', '#F9A8D4', 'جدة'],
          child: ['#0284C7', '#38BDF8', 'ولد'],
          baby: ['#DB2777', '#F472B6', 'بنت'],
          family: ['#14532D', '#22C55E', 'أسرة'],
          friend: ['#D97706', '#FBBF24', 'صديق'],
          head: ['#0369A1', '#38BDF8', 'رأس'],
          eye: ['#0284C7', '#7DD3FC', 'عين'],
          ear: ['#0F766E', '#2DD4BF', 'أذن'],
          nose: ['#0D9488', '#5EEAD4', 'أنف'],
          mouth: ['#E11D48', '#FB7185', 'فم'],
          hand: ['#D97706', '#FCD34D', 'يد'],
          foot: ['#4F46E5', '#818CF8', 'رجل'],
          tooth: ['#0284C7', '#E0F2FE', 'سن'],
          hair: ['#78350F', '#D97706', 'شعر'],
          pillow: ['#6366F1', '#A5B4FC', 'وسادة'],
          teacher: ['#14532D', '#34D399', 'معلم'],
          student: ['#0369A1', '#38BDF8', 'تلميذ'],
          bag: ['#B45309', '#F59E0B', 'حقيبة'],
          board: ['#166534', '#4ADE80', 'سبورة'],
          paper: ['#475569', '#CBD5E1', 'ورقة'],
          road: ['#334155', '#94A3B8', 'طريق'],
          salah: ['#14532D', '#F5C542', 'صلاة'],
          dua: ['#0F766E', '#FBBF24', 'دعاء'],
          knowledge: ['#14532D', '#F59E0B', 'علم'],
        };
        const [bgA, bgB, label] = paletteMap[kind] || ['#14532D', '#22C55E', 'عربي'];
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}_med`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={bgB} />
                <stop offset="100%" stopColor={bgA} />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r="52" fill={`url(#${uid}_med)`} stroke="#FDE68A" strokeWidth="4" />
            <circle cx="80" cy="80" r="42" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.45" />
            <ellipse cx="62" cy="52" rx="18" ry="9" fill="#FFFFFF" opacity="0.25" transform="rotate(-22 62 52)" />
            <text
              x="80"
              y="91"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="30"
              fontWeight="800"
              fontFamily="'Noto Naskh Arabic', 'Amiri', serif"
            >
              {label}
            </text>
          </g>
        );
      }
    }
  };

  return (
    <svg
      viewBox="0 0 160 160"
      className={`${dim} drop-shadow-[0_14px_18px_rgba(15,38,24,0.28)] select-none`}
      aria-hidden="true"
    >
      {renderShape()}
    </svg>
  );
};

interface WordObjectArtworkProps {
  kind: WordObjectKind;
  alt: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the genuine Pixar-style 3D WebP object render when available (starter 24+ objects),
 * falling back seamlessly to the cohesive 3D-shaded vector artwork if unavailable or on error.
 */
export const WordObjectArtwork: React.FC<WordObjectArtworkProps> = ({
  kind,
  alt,
  size = 'md',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imgUrl = getArabic3DObjectImageUrl(kind);

  const boxSize =
    size === 'xs'
      ? 'w-11 h-11'
      : size === 'sm'
      ? 'w-16 h-16'
      : size === 'md'
      ? 'w-20 h-20 sm:w-24 sm:h-24'
      : 'w-48 h-48 sm:w-56 sm:h-56';

  if (imgUrl && !imgFailed) {
    return (
      <img
        src={imgUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setImgFailed(true)}
        className={`${boxSize} object-contain rounded-2xl select-none pointer-events-none ${className}`}
      />
    );
  }

  return (
    <div className={`flex items-center justify-center ${boxSize} ${className}`}>
      <WordObjectIllustration
        kind={kind}
        size={size === 'xs' || size === 'sm' ? 'sm' : size === 'md' ? 'md' : 'lg'}
      />
    </div>
  );
};

interface WordObjectThumbnailProps {
  word: ArabicAdventureWord;
  size?: 'xs' | 'sm' | 'md';
  locked?: boolean;
}

/**
 * Clean warm-ivory 3D pedestal tile (no noisy blurred photo backdrop).
 */
export const WordObjectThumbnail: React.FC<WordObjectThumbnailProps> = ({
  word,
  size = 'md',
  locked = false,
}) => {
  const padClass = size === 'xs' ? 'p-1' : size === 'sm' ? 'p-1.5' : 'p-2';
  return (
    <div
      className={`relative flex items-center justify-center rounded-[20px] overflow-hidden bg-[#FAF8F2] dark:bg-[#F7F1E3] border border-[#EAE0C8] dark:border-amber-400/35 shadow-[0_6px_16px_rgba(15,48,28,0.08)] ${padClass} ${
        locked ? 'opacity-45 grayscale' : ''
      }`}
    >
      <WordObjectArtwork
        kind={word.objectKind}
        alt={word.meanings.en}
        size={size}
      />
    </div>
  );
};

interface WordObjectViewerProps {
  word: ArabicAdventureWord;
  isAudioMuted?: boolean;
  onTapObject?: () => void;
  promptLabel?: string;
}

/**
 * Clean Pixar-style 3D Studio Pedestal Stage for Arabic Word Lessons.
 * Features a serene porcelain cream studio surface, grounded elliptical plinth shadow,
 * pointer/touch 3D tilt, 360° spin preview, and gentle tactile micro-sound on tap.
 */
export const WordObjectViewer: React.FC<WordObjectViewerProps> = ({
  word,
  isAudioMuted = false,
  onTapObject,
  promptLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const world = getWorldConfig(word.worldId);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hasReal3D = Boolean(getArabic3DObjectImageUrl(word.objectKind));

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [tapCount, setTapCount] = useState(0);
  const [spinDeg, setSpinDeg] = useState(0);
  const [sparkleVisible, setSparkleVisible] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-12, Math.min(12, -ny * 22)),
      ry: Math.max(-14, Math.min(14, nx * 26)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleTap = () => {
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setTapCount((c) => c + 1);
    setSparkleVisible(true);
    window.setTimeout(() => setSparkleVisible(false), 620);
    onTapObject?.();
  };

  const handleSpin = (e: React.MouseEvent) => {
    e.stopPropagation();
    void triggerLightHaptic();
    playTactileObjectSound(word.objectKind, isAudioMuted);
    setSpinDeg((d) => d + 360);
  };

  return (
    <div
      ref={stageRef}
      data-no-swipe="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative rounded-[28px] overflow-hidden border border-[#E7DEC8] dark:border-emerald-700/50 shadow-[0_14px_34px_rgba(12,48,28,0.10)] bg-[#FAF8F2] dark:bg-[#102B20]"
    >
      {/* Soft Studio Top Highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.85)_0%,rgba(253,251,247,0.2)_60%,rgba(236,226,202,0.35)_100%)] dark:bg-[radial-gradient(circle_at_50%_28%,rgba(250,242,223,0.14)_0%,rgba(16,43,32,0)_65%)] pointer-events-none"
      />

      {/* Quiet Stage Header (Zero Pill Clutter) */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
        <p className="text-xs font-semibold text-[#3C5C4A] dark:text-emerald-200/85">
          {world.title}
          <span aria-hidden="true" className="mx-1.5 opacity-50">
            ·
          </span>
          <span className="text-[#14532D] dark:text-amber-300">
            {hasReal3D ? '3D Toy View' : world.environmentName}
          </span>
        </p>

        <button
          type="button"
          onClick={handleSpin}
          aria-label="Spin object 360 degrees"
          className="min-h-[40px] px-3 rounded-xl bg-white/90 dark:bg-emerald-950/80 text-[#14532D] dark:text-emerald-100 border border-[#E6DCC4] dark:border-emerald-700/60 text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs active:scale-95 transition whitespace-nowrap shrink-0"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Spin</span>
        </button>
      </div>

      {/* Interactive 3D Pedestal Stage */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={`Tap ${word.meanings.en} to bounce and hear Arabic`}
        className="relative z-10 w-full pt-2 pb-5 px-4 flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-b-[28px]"
      >
        <div
          style={{ perspective: '900px' }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            key={tapCount}
            animate={
              prefersReducedMotion
                ? { scale: 1 }
                : {
                    rotateX: tilt.rx,
                    rotateY: tilt.ry + spinDeg,
                    y: [0, -6, 0],
                    scale: tapCount > 0 ? [1, 1.09, 0.98, 1] : 1,
                  }
            }
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              rotateY: { duration: 0.75, ease: 'easeOut' },
              rotateX: { duration: 0.25, ease: 'easeOut' },
              scale: { duration: 0.38, ease: 'easeOut' },
            }}
            className={`will-change-transform rounded-[26px] ${
              hasReal3D
                ? 'bg-[#FAF8F2] p-2 shadow-[0_14px_28px_rgba(20,60,36,0.12)] border border-[#EFE6D2]'
                : ''
            }`}
          >
            <WordObjectArtwork
              kind={word.objectKind}
              alt={word.meanings.en}
              size="lg"
            />
          </motion.div>

          {/* Gentle Sparkle Burst on Tap */}
          {sparkleVisible && !prefersReducedMotion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: 1, scale: 1.15, y: -4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -top-1 -right-2 text-amber-500 pointer-events-none"
            >
              <Sparkles className="w-7 h-7 fill-amber-300" />
            </motion.div>
          )}
        </div>

        {/* Clean Studio Plinth Shadow */}
        <div
          aria-hidden="true"
          className="w-36 h-3.5 mt-2.5 rounded-full bg-[#14532D]/14 dark:bg-black/45 blur-[4px]"
        />

        <p className="mt-2.5 text-xs font-semibold text-[#3B5949] dark:text-emerald-200/85">
          {promptLabel || `Tap the ${word.meanings.en.toLowerCase()} to bounce & hear Arabic`}
        </p>
      </button>
    </div>
  );
};
