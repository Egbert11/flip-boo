import type { ReactNode } from 'react';
import { PersonBadge } from './IllustrationHelpers';

export const LIFE_AND_ACTIONS: Record<
  | 'eye' | 'ear' | 'nose' | 'mouth' | 'hand' | 'foot' | 'head' | 'tooth'
  | 'milk' | 'bread' | 'cake' | 'egg' | 'water' | 'juice' | 'rice' | 'icecream'
  | 'mom' | 'dad' | 'baby' | 'grandma' | 'grandpa' | 'sister' | 'brother'
  | 'ball' | 'doll' | 'robot' | 'kite' | 'hat' | 'shoe' | 'shirt' | 'coat'
  | 'run' | 'jump' | 'sleep' | 'eat' | 'drink' | 'smile' | 'clap' | 'dance' | 'swim' | 'read',
  ReactNode
> = {
  // === BODY (8) ===
  eye: (
    <>
      <path d="M12 50 Q50 18 88 50 Q50 82 12 50 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="16" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="8" fill="#0F172A" />
      <circle cx="55" cy="45" r="3.5" fill="#FFFFFF" />
    </>
  ),
  ear: (
    <>
      <path d="M42 20 C68 14 80 34 74 56 C70 72 58 84 44 82 C34 80 30 68 38 62" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M46 34 C60 32 64 46 56 56 C50 62 44 58 46 50" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  nose: (
    <>
      <path d="M50 22 L42 58 C40 66 44 72 52 72 C62 72 68 66 64 56 C61 50 56 48 54 42" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="64" r="2.5" fill="#92400E" />
      <circle cx="56" cy="64" r="2.5" fill="#92400E" />
    </>
  ),
  mouth: (
    <>
      <path d="M16 48 Q36 32 50 42 Q64 32 84 48 Q74 72 50 72 Q26 72 16 48 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 50 Q50 56 76 50" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 66 Q50 58 62 66" fill="#FB7185" />
    </>
  ),
  hand: (
    <>
      <path
        d="M30 58 L22 40 C20 35 26 32 30 37 L35 46 L35 22 C35 16 43 16 43 22 L44 44 L48 16 C48 10 56 10 56 16 L56 44 L62 20 C62 14 70 15 69 22 L66 46 L74 28 C76 23 83 25 81 31 L73 58 C70 76 58 84 46 84 C34 84 30 74 30 58 Z"
        fill="#FDE68A"
        stroke="#B45309"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </>
  ),
  foot: (
    <>
      <path d="M36 24 C36 46 30 56 26 66 C22 76 34 84 52 82 C68 80 78 72 74 60 C70 50 58 46 56 24 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="64" r="4" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
      <circle cx="40" cy="60" r="3.5" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
      <circle cx="48" cy="58" r="3" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
    </>
  ),
  head: (
    <PersonBadge hair="#92400E" shirt="#38BDF8" />
  ),
  tooth: (
    <>
      <path
        d="M28 24 C20 24 18 40 24 54 L30 80 C32 86 40 84 42 74 L46 60 C48 56 52 56 54 60 L58 74 C60 84 68 86 70 80 L76 54 C82 40 80 24 72 24 C64 24 56 30 50 30 C44 30 36 24 28 24 Z"
        fill="#FFFFFF"
        stroke="#0284C7"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="44" r="3" fill="#1E293B" />
      <circle cx="60" cy="44" r="3" fill="#1E293B" />
      <path d="M44 50 Q50 55 56 50" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),

  // === FOOD & DRINKS (8) ===
  milk: (
    <>
      <polygon points="32,26 50,14 68,26" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
      <rect x="30" y="26" width="40" height="58" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
      <rect x="30" y="46" width="40" height="22" fill="#38BDF8" />
      <circle cx="50" cy="57" r="7" fill="#FFFFFF" />
    </>
  ),
  bread: (
    <>
      <path d="M22 46 C14 36 22 20 50 20 C78 20 86 36 78 46 L76 78 C76 82 72 84 68 84 L32 84 C28 84 24 82 24 78 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 48 L30 76 L70 76 L70 48 C74 40 70 28 50 28 C30 28 26 40 30 48 Z" fill="#FEF3C7" />
    </>
  ),
  cake: (
    <>
      <rect x="20" y="54" width="60" height="28" rx="6" fill="#FBCFE8" stroke="#BE185D" strokeWidth="3" />
      <path d="M20 58 Q30 66 40 58 Q50 66 60 58 Q70 66 80 58 L80 48 L20 48 Z" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2.5" />
      <rect x="47" y="28" width="6" height="20" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2" />
      <path d="M50 14 Q56 22 50 28 Q44 22 50 14 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
    </>
  ),
  egg: (
    <>
      <path d="M50 16 C32 16 24 44 24 62 C24 78 36 86 50 86 C64 86 76 78 76 62 C76 44 68 16 50 16 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
      <circle cx="41" cy="54" r="3.4" fill="#1E293B" />
      <circle cx="59" cy="54" r="3.4" fill="#1E293B" />
      <path d="M44 62 Q50 67 56 62" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  water: (
    <>
      <polygon points="28,28 72,28 65,82 35,82" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
      <path d="M31 48 Q42 42 50 48 Q58 54 69 48 L64 80 L36 80 Z" fill="#38BDF8" />
      <circle cx="44" cy="64" r="3" fill="#FFFFFF" opacity="0.8" />
      <circle cx="56" cy="58" r="2.2" fill="#FFFFFF" opacity="0.8" />
    </>
  ),
  juice: (
    <>
      <line x1="60" y1="14" x2="54" y2="34" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
      <polygon points="30,32 70,32 64,82 36,82" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="33,44 67,44 62,80 38,80" fill="#FB923C" />
      <circle cx="70" cy="32" r="10" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" />
    </>
  ),
  rice: (
    <>
      <path d="M26 50 C26 30 74 30 74 50 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
      <path d="M18 50 L82 50 C80 74 66 82 50 82 C34 82 20 74 18 50 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" strokeLinejoin="round" />
      <line x1="58" y1="22" x2="78" y2="42" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="66" y1="18" x2="84" y2="38" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  icecream: (
    <>
      <polygon points="34,48 66,48 50,88" fill="#F59E0B" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="40" cy="40" r="14" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.8" />
      <circle cx="60" cy="40" r="14" fill="#A5F3FC" stroke="#0891B2" strokeWidth="2.8" />
      <circle cx="50" cy="27" r="14" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.8" />
      <circle cx="50" cy="12" r="5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
    </>
  ),

  // === FAMILY (7) ===
  mom: <PersonBadge hair="#7C2D12" shirt="#F472B6" bow />,
  dad: <PersonBadge hair="#1E293B" shirt="#3B82F6" glasses />,
  baby: <PersonBadge hair="#F59E0B" shirt="#FDE047" pacifier />,
  grandma: <PersonBadge hair="#CBD5E1" shirt="#A855F7" glasses />,
  grandpa: <PersonBadge hair="#CBD5E1" shirt="#10B981" glasses mustache />,
  sister: <PersonBadge hair="#B45309" shirt="#FB7185" bow />,
  brother: <PersonBadge hair="#451A03" shirt="#22C55E" />,

  // === TOYS & CLOTHES (8) ===
  ball: (
    <>
      <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
      <path d="M50 16 A34 34 0 0 1 84 50 L50 50 Z" fill="#EF4444" />
      <path d="M50 84 A34 34 0 0 1 16 50 L50 50 Z" fill="#3B82F6" />
      <path d="M16 50 A34 34 0 0 1 50 16 L50 50 Z" fill="#FACC15" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#1E293B" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
    </>
  ),
  doll: (
    <>
      <circle cx="50" cy="34" r="18" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
      <path d="M32 34 C32 18 68 18 68 34 C60 26 40 26 32 34 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
      <circle cx="43" cy="34" r="2.8" fill="#1E293B" />
      <circle cx="57" cy="34" r="2.8" fill="#1E293B" />
      <path d="M45 42 Q50 46 55 42" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
      <polygon points="36,54 64,54 74,84 26,84" fill="#F472B6" stroke="#9D174D" strokeWidth="3" strokeLinejoin="round" />
    </>
  ),
  robot: (
    <>
      <line x1="50" y1="12" x2="50" y2="24" stroke="#475569" strokeWidth="3.5" />
      <circle cx="50" cy="12" r="5" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
      <rect x="26" y="24" width="48" height="34" rx="8" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
      <circle cx="39" cy="39" r="5" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
      <circle cx="61" cy="39" r="5" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
      <rect x="38" y="49" width="24" height="5" rx="2" fill="#1E293B" />
      <rect x="30" y="60" width="40" height="24" rx="6" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
      <circle cx="50" cy="72" r="5" fill="#F43F5E" />
    </>
  ),
  kite: (
    <>
      <polygon points="50,12 80,42 50,74 20,42" fill="#FACC15" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="50,12 80,42 50,42" fill="#F43F5E" />
      <polygon points="20,42 50,42 50,74" fill="#3B82F6" />
      <line x1="50" y1="12" x2="50" y2="74" stroke="#78350F" strokeWidth="2.5" />
      <line x1="20" y1="42" x2="80" y2="42" stroke="#78350F" strokeWidth="2.5" />
      <path d="M50 74 Q58 82 48 88" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  hat: (
    <>
      <path d="M26 60 C26 32 74 32 74 60 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
      <path d="M14 60 Q50 68 86 60 Q86 68 50 72 Q14 68 14 60 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
      <rect x="26" y="52" width="48" height="7" fill="#FACC15" />
    </>
  ),
  shoe: (
    <>
      <path d="M22 36 L44 36 L52 54 L78 58 C84 60 86 72 80 76 L20 76 L22 36 Z" fill="#10B981" stroke="#065F46" strokeWidth="3" strokeLinejoin="round" />
      <rect x="18" y="72" width="66" height="8" rx="4" fill="#FFFFFF" stroke="#065F46" strokeWidth="2.5" />
      <line x1="46" y1="46" x2="54" y2="44" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="52" x2="58" y2="50" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  shirt: (
    <>
      <path d="M32 20 L14 34 L24 48 L32 42 L32 82 L68 82 L68 42 L76 48 L86 34 L68 20 Q50 30 32 20 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="36,20 50,34 42,24" fill="#FFFFFF" />
      <polygon points="64,20 50,34 58,24" fill="#FFFFFF" />
    </>
  ),
  coat: (
    <>
      <path d="M32 18 L12 36 L22 50 L30 44 L28 84 L72 84 L70 44 L78 50 L88 36 L68 18 Q50 28 32 18 Z" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" strokeLinejoin="round" />
      <line x1="50" y1="26" x2="50" y2="84" stroke="#6B21A8" strokeWidth="2.8" />
      <circle cx="44" cy="44" r="2.8" fill="#FDE047" />
      <circle cx="44" cy="58" r="2.8" fill="#FDE047" />
      <circle cx="44" cy="72" r="2.8" fill="#FDE047" />
    </>
  ),

  // === ACTIONS (10) ===
  run: (
    <>
      <circle cx="56" cy="24" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.8" />
      <path d="M52 36 L44 58 L64 68 L74 82" fill="none" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 58 L26 70 L20 82" fill="none" stroke="#3B82F6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 42 L52 40 L68 48" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="36" x2="26" y2="36" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="10" y1="48" x2="22" y2="48" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  jump: (
    <>
      <circle cx="50" cy="22" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.8" />
      <path d="M30 28 L50 38 L70 28" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
      <line x1="50" y1="36" x2="50" y2="56" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 56 L34 70 L28 64" fill="none" stroke="#3B82F6" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M50 56 L66 70 L72 64" fill="none" stroke="#3B82F6" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M40 84 L50 74 L60 84" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  sleep: (
    <>
      <circle cx="44" cy="54" r="24" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
      <path d="M32 52 Q37 56 42 52" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M48 52 Q53 56 58 52" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="45" cy="64" r="3.5" fill="#FB7185" />
      <text x="64" y="34" fontSize="16" fontWeight="900" fill="#6366F1">Z</text>
      <text x="74" y="22" fontSize="13" fontWeight="900" fill="#818CF8">z</text>
    </>
  ),
  eat: (
    <>
      <circle cx="50" cy="56" r="28" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
      <circle cx="50" cy="56" r="18" fill="#FEF3C7" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M22 24 L22 44 M18 24 L18 34 M26 24 L26 34 M22 44 L22 76" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="78" cy="30" rx="6" ry="9" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
      <line x1="78" y1="39" x2="78" y2="76" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  drink: (
    <>
      <polygon points="32,32 68,32 62,82 38,82" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
      <path d="M56 14 L56 32 L50 60" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="35,48 65,48 60,80 40,80" fill="#38BDF8" />
    </>
  ),
  smile: (
    <>
      <circle cx="50" cy="50" r="34" fill="#FDE047" stroke="#CA8A04" strokeWidth="3.5" />
      <path d="M32 42 Q37 36 42 42" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M58 42 Q63 36 68 42" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="29" cy="52" rx="5" ry="3" fill="#FB7185" opacity="0.65" />
      <ellipse cx="71" cy="52" rx="5" ry="3" fill="#FB7185" opacity="0.65" />
      <path d="M32 56 Q50 74 68 56" fill="none" stroke="#1E293B" strokeWidth="3.8" strokeLinecap="round" />
    </>
  ),
  clap: (
    <>
      <ellipse cx="36" cy="56" rx="14" ry="22" transform="rotate(-18 36 56)" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
      <ellipse cx="64" cy="56" rx="14" ry="22" transform="rotate(18 64 56)" fill="#FCD34D" stroke="#B45309" strokeWidth="3" />
      <line x1="50" y1="14" x2="50" y2="26" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="34" y1="20" x2="40" y2="28" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="66" y1="20" x2="60" y2="28" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  dance: (
    <>
      <circle cx="72" cy="24" r="5" fill="#A855F7" />
      <line x1="77" y1="24" x2="77" y2="12" stroke="#A855F7" strokeWidth="3" />
      <circle cx="46" cy="26" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.8" />
      <path d="M24 38 L46 42 L68 30" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
      <polygon points="38,42 54,42 62,68 30,68" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="40" y1="68" x2="34" y2="84" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
      <line x1="52" y1="68" x2="62" y2="82" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  swim: (
    <>
      <circle cx="62" cy="40" r="10" fill="#FDE68A" stroke="#B45309" strokeWidth="2.8" />
      <path d="M24 52 L48 50 L62 56" fill="none" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
      <path d="M40 48 L54 32" fill="none" stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" />
      <path d="M10 66 Q24 58 38 66 T66 66 T92 66" fill="none" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
      <path d="M10 78 Q24 70 38 78 T66 78 T92 78" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  read: (
    <>
      <path d="M14 28 L48 34 L48 78 L14 72 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
      <path d="M86 28 L52 34 L52 78 L86 72 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="3" strokeLinejoin="round" />
      <line x1="22" y1="42" x2="40" y2="45" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <line x1="22" y1="52" x2="40" y2="55" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="45" x2="78" y2="42" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="55" x2="78" y2="52" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
