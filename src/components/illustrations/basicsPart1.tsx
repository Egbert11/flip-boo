import type { ReactNode } from 'react';
import { PaintSplash } from './IllustrationHelpers';

export const BASICS_PART_1: Record<
  | 'car' | 'bus' | 'train' | 'plane' | 'boat' | 'bike' | 'truck' | 'rocket'
  | 'cat' | 'dog' | 'duck' | 'frog' | 'bear' | 'lion' | 'pig' | 'cow' | 'rabbit' | 'elephant'
  | 'apple' | 'banana' | 'orange' | 'grape' | 'pear' | 'peach' | 'watermelon' | 'strawberry'
  | 'red' | 'blue' | 'yellow' | 'green' | 'pink' | 'purple' | 'black' | 'white',
  ReactNode
> = {
  car: (
    <>
      <path d="M16 56 L24 36 C26 32 31 30 36 30 L64 30 C69 30 74 32 76 36 L84 56 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
      <rect x="10" y="52" width="80" height="20" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
      <path d="M28 50 L33 36 L67 36 L72 50 Z" fill="#BAE6FD" stroke="#991B1B" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="50" y1="36" x2="50" y2="50" stroke="#991B1B" strokeWidth="2.5" />
      <circle cx="17" cy="61" r="4" fill="#FDE047" />
      <circle cx="83" cy="61" r="4" fill="#FDE047" />
      <circle cx="28" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="28" cy="73" r="4" fill="#CBD5E1" />
      <circle cx="72" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="72" cy="73" r="4" fill="#CBD5E1" />
    </>
  ),
  bus: (
    <>
      <rect x="10" y="26" width="80" height="46" rx="10" fill="#FBBF24" stroke="#92400E" strokeWidth="3" />
      <rect x="16" y="34" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#92400E" strokeWidth="2.2" />
      <rect x="40" y="34" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#92400E" strokeWidth="2.2" />
      <rect x="64" y="34" width="18" height="26" rx="3" fill="#BAE6FD" stroke="#92400E" strokeWidth="2.2" />
      <rect x="10" y="56" width="80" height="6" fill="#F59E0B" />
      <circle cx="28" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="28" cy="73" r="4" fill="#E2E8F0" />
      <circle cx="72" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="72" cy="73" r="4" fill="#E2E8F0" />
    </>
  ),
  train: (
    <>
      <circle cx="28" cy="22" r="5" fill="#E2E8F0" />
      <circle cx="38" cy="15" r="7" fill="#F1F5F9" />
      <rect x="22" y="28" width="12" height="14" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="52" y="28" width="32" height="40" rx="6" fill="#10B981" stroke="#065F46" strokeWidth="3" />
      <rect x="16" y="40" width="44" height="28" rx="6" fill="#34D399" stroke="#065F46" strokeWidth="3" />
      <rect x="59" y="35" width="18" height="14" rx="3" fill="#BAE6FD" stroke="#065F46" strokeWidth="2.2" />
      <polygon points="16,68 8,74 18,74" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="28" cy="73" r="9" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="49" cy="73" r="9" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="73" cy="73" r="9" fill="#334155" stroke="#0F172A" strokeWidth="3" />
    </>
  ),
  plane: (
    <>
      <path d="M18 52 L34 26 L46 26 L38 52 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M12 48 L78 44 C88 44 92 50 86 56 C80 60 64 62 38 62 L18 62 L10 42 L18 42 L22 50 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 56 L54 78 L66 78 L58 56 Z" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="52" cy="52" r="4" fill="#E0F2FE" />
      <circle cx="64" cy="51" r="4" fill="#E0F2FE" />
      <path d="M74 47 L84 49 L76 53 Z" fill="#E0F2FE" />
    </>
  ),
  boat: (
    <>
      <line x1="48" y1="14" x2="48" y2="56" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <polygon points="50,16 50,52 80,50" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="46,22 46,52 22,50" fill="#FDE047" stroke="#A16207" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M14 56 L86 56 L74 74 L26 74 Z" fill="#06B6D4" stroke="#155E75" strokeWidth="3" strokeLinejoin="round" />
      <path d="M10 78 Q22 72 34 78 T58 78 T82 78 T94 78" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  bike: (
    <>
      <circle cx="24" cy="66" r="15" fill="none" stroke="#334155" strokeWidth="4.5" />
      <circle cx="24" cy="66" r="4" fill="#8B5CF6" />
      <circle cx="76" cy="66" r="15" fill="none" stroke="#334155" strokeWidth="4.5" />
      <circle cx="76" cy="66" r="4" fill="#8B5CF6" />
      <path d="M24 66 L44 44 L66 44 L48 66 Z" fill="none" stroke="#8B5CF6" strokeWidth="4.5" strokeLinejoin="round" />
      <line x1="63" y1="36" x2="76" y2="66" stroke="#8B5CF6" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="40" y1="38" x2="48" y2="66" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />
      <rect x="33" y="34" width="14" height="5" rx="2.5" fill="#1E293B" />
      <path d="M58 34 L70 34" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  truck: (
    <>
      <rect x="10" y="32" width="46" height="36" rx="5" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
      <path d="M56 42 L76 42 L86 54 L86 68 L56 68 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
      <path d="M61 47 L74 47 L81 55 L61 55 Z" fill="#BAE6FD" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="26" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="26" cy="73" r="4" fill="#CBD5E1" />
      <circle cx="72" cy="73" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="72" cy="73" r="4" fill="#CBD5E1" />
    </>
  ),
  rocket: (
    <>
      <path d="M40 72 L50 90 L60 72 Z" fill="#F59E0B" stroke="#EA580C" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 72 L50 83 L56 72 Z" fill="#FEF08A" />
      <path d="M32 54 L18 70 L32 68 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M68 54 L82 70 L68 68 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M50 10 C64 22 68 46 64 70 L36 70 C32 46 36 22 50 10 Z" fill="#F8FAFC" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
      <path d="M39 26 Q50 22 61 26 L58 18 Q50 11 42 18 Z" fill="#EC4899" />
      <circle cx="50" cy="44" r="10" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
      <circle cx="47" cy="41" r="3" fill="#FFFFFF" opacity="0.8" />
    </>
  ),
  cat: (
    <>
      <polygon points="24,38 20,14 42,26" fill="#FB923C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="76,38 80,14 58,26" fill="#FB923C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="26,33 24,20 37,27" fill="#FDA4AF" />
      <polygon points="74,33 76,20 63,27" fill="#FDA4AF" />
      <ellipse cx="50" cy="56" rx="32" ry="27" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
      <circle cx="38" cy="52" r="4" fill="#1E293B" />
      <circle cx="62" cy="52" r="4" fill="#1E293B" />
      <polygon points="46,60 54,60 50,65" fill="#F43F5E" />
      <path d="M43 68 Q50 73 50 65 Q50 73 57 68" fill="none" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="16" y1="58" x2="29" y2="60" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="65" x2="29" y2="64" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="84" y1="58" x2="71" y2="60" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="84" y1="65" x2="71" y2="64" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  dog: (
    <>
      <ellipse cx="22" cy="46" rx="10" ry="20" transform="rotate(14 22 46)" fill="#92400E" stroke="#451A03" strokeWidth="3" />
      <ellipse cx="78" cy="46" rx="10" ry="20" transform="rotate(-14 78 46)" fill="#92400E" stroke="#451A03" strokeWidth="3" />
      <circle cx="50" cy="52" r="28" fill="#FCD34D" stroke="#92400E" strokeWidth="3" />
      <ellipse cx="50" cy="62" rx="16" ry="12" fill="#FEF3C7" />
      <circle cx="39" cy="46" r="4" fill="#1E293B" />
      <circle cx="61" cy="46" r="4" fill="#1E293B" />
      <ellipse cx="50" cy="56" rx="6" ry="4.5" fill="#1E293B" />
      <path d="M44 65 Q50 71 56 65" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M47 68 Q50 76 53 68" fill="#FB7185" />
    </>
  ),
  duck: (
    <>
      <circle cx="50" cy="52" r="28" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
      <path d="M44 24 Q50 14 56 24" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
      <circle cx="38" cy="46" r="4" fill="#1E293B" />
      <circle cx="62" cy="46" r="4" fill="#1E293B" />
      <ellipse cx="32" cy="54" rx="4" ry="2.5" fill="#FB7185" opacity="0.6" />
      <ellipse cx="68" cy="54" rx="4" ry="2.5" fill="#FB7185" opacity="0.6" />
      <ellipse cx="50" cy="60" rx="15" ry="8" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
      <path d="M42 60 Q50 64 58 60" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  frog: (
    <>
      <circle cx="32" cy="30" r="12" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
      <circle cx="68" cy="30" r="12" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
      <circle cx="32" cy="30" r="7" fill="#FFFFFF" />
      <circle cx="68" cy="30" r="7" fill="#FFFFFF" />
      <circle cx="33" cy="30" r="3.5" fill="#1E293B" />
      <circle cx="67" cy="30" r="3.5" fill="#1E293B" />
      <ellipse cx="50" cy="58" rx="33" ry="24" fill="#4ADE80" stroke="#166534" strokeWidth="3" />
      <ellipse cx="50" cy="66" rx="22" ry="12" fill="#BBF7D0" />
      <ellipse cx="28" cy="56" rx="4.5" ry="3" fill="#FB7185" opacity="0.65" />
      <ellipse cx="72" cy="56" rx="4.5" ry="3" fill="#FB7185" opacity="0.65" />
      <path d="M35 55 Q50 67 65 55" fill="none" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bear: (
    <>
      <circle cx="24" cy="28" r="11" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      <circle cx="76" cy="28" r="11" fill="#B45309" stroke="#78350F" strokeWidth="3" />
      <circle cx="24" cy="28" r="5" fill="#FDE68A" />
      <circle cx="76" cy="28" r="5" fill="#FDE68A" />
      <circle cx="50" cy="54" r="30" fill="#D97706" stroke="#78350F" strokeWidth="3" />
      <ellipse cx="50" cy="62" rx="15" ry="11" fill="#FDE68A" />
      <circle cx="38" cy="47" r="4" fill="#1E293B" />
      <circle cx="62" cy="47" r="4" fill="#1E293B" />
      <ellipse cx="50" cy="57" rx="5.5" ry="4" fill="#451A03" />
      <path d="M44 65 Q50 70 56 65" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  lion: (
    <>
      <circle cx="50" cy="52" r="36" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeDasharray="10 4" />
      <circle cx="50" cy="52" r="33" fill="#F97316" />
      <circle cx="28" cy="30" r="8" fill="#FBBF24" stroke="#9A3412" strokeWidth="2.5" />
      <circle cx="72" cy="30" r="8" fill="#FBBF24" stroke="#9A3412" strokeWidth="2.5" />
      <circle cx="50" cy="54" r="24" fill="#FCD34D" stroke="#9A3412" strokeWidth="2.8" />
      <circle cx="40" cy="49" r="3.8" fill="#1E293B" />
      <circle cx="60" cy="49" r="3.8" fill="#1E293B" />
      <polygon points="45,56 55,56 50,62" fill="#9A3412" />
      <path d="M43 65 Q50 70 57 65" fill="none" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  pig: (
    <>
      <polygon points="24,40 20,18 42,28" fill="#F472B6" stroke="#9D174D" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="76,40 80,18 58,28" fill="#F472B6" stroke="#9D174D" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="55" r="30" fill="#FBCFE8" stroke="#9D174D" strokeWidth="3" />
      <circle cx="37" cy="47" r="3.8" fill="#1E293B" />
      <circle cx="63" cy="47" r="3.8" fill="#1E293B" />
      <ellipse cx="50" cy="60" rx="14" ry="10" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
      <circle cx="45" cy="60" r="2.8" fill="#9D174D" />
      <circle cx="55" cy="60" r="2.8" fill="#9D174D" />
    </>
  ),
  cow: (
    <>
      <path d="M26 28 Q20 14 32 22" fill="#FEF3C7" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 28 Q80 14 68 22" fill="#FEF3C7" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="18" cy="40" rx="9" ry="5" transform="rotate(-20 18 40)" fill="#334155" />
      <ellipse cx="82" cy="40" rx="9" ry="5" transform="rotate(20 82 40)" fill="#334155" />
      <ellipse cx="50" cy="52" rx="28" ry="27" fill="#FFFFFF" stroke="#334155" strokeWidth="3" />
      <path d="M30 32 Q42 36 38 46 Q28 46 25 38 Z" fill="#334155" />
      <circle cx="38" cy="48" r="3.8" fill="#1E293B" />
      <circle cx="62" cy="48" r="3.8" fill="#1E293B" />
      <ellipse cx="50" cy="66" rx="20" ry="13" fill="#FBCFE8" stroke="#9D174D" strokeWidth="2.5" />
      <circle cx="43" cy="64" r="2.6" fill="#9D174D" />
      <circle cx="57" cy="64" r="2.6" fill="#9D174D" />
    </>
  ),
  rabbit: (
    <>
      <ellipse cx="36" cy="26" rx="9" ry="20" transform="rotate(-8 36 26)" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
      <ellipse cx="64" cy="26" rx="9" ry="20" transform="rotate(8 64 26)" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
      <ellipse cx="36" cy="27" rx="4.5" ry="13" transform="rotate(-8 36 27)" fill="#FBCFE8" />
      <ellipse cx="64" cy="27" rx="4.5" ry="13" transform="rotate(8 64 27)" fill="#FBCFE8" />
      <ellipse cx="50" cy="60" rx="29" ry="24" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
      <circle cx="38" cy="55" r="3.8" fill="#1E293B" />
      <circle cx="62" cy="55" r="3.8" fill="#1E293B" />
      <ellipse cx="31" cy="62" rx="4" ry="2.5" fill="#FDA4AF" />
      <ellipse cx="69" cy="62" rx="4" ry="2.5" fill="#FDA4AF" />
      <polygon points="46,62 54,62 50,66" fill="#F43F5E" />
      <path d="M44 69 Q50 74 56 69" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  elephant: (
    <>
      <ellipse cx="20" cy="50" rx="14" ry="22" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
      <ellipse cx="80" cy="50" rx="14" ry="22" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
      <ellipse cx="20" cy="52" rx="8" ry="13" fill="#FBCFE8" />
      <ellipse cx="80" cy="52" rx="8" ry="13" fill="#FBCFE8" />
      <circle cx="50" cy="48" r="26" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
      <path d="M44 54 C44 74 52 84 62 78 C66 75 63 69 58 72 C54 74 53 66 54 54" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="39" cy="43" r="3.8" fill="#1E293B" />
      <circle cx="61" cy="43" r="3.8" fill="#1E293B" />
      <ellipse cx="32" cy="50" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="68" cy="50" rx="4" ry="2.5" fill="#FDA4AF" opacity="0.7" />
    </>
  ),
  apple: (
    <>
      <path d="M50 26 Q52 14 60 12" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <path d="M52 22 Q68 12 72 24 Q60 30 52 22 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.2" />
      <path d="M50 30 C32 24 18 38 22 60 C25 78 40 86 50 82 C60 86 75 78 78 60 C82 38 68 24 50 30 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
      <ellipse cx="34" cy="46" rx="4" ry="8" transform="rotate(-20 34 46)" fill="#FCA5A5" opacity="0.7" />
      <circle cx="40" cy="55" r="3.5" fill="#1E293B" />
      <circle cx="60" cy="55" r="3.5" fill="#1E293B" />
      <path d="M44 63 Q50 68 56 63" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  banana: (
    <>
      <path d="M22 68 C32 82 68 78 80 34 C82 24 76 16 70 18 C67 34 52 56 26 58 C18 59 16 64 22 68 Z" fill="#FDE047" stroke="#A16207" strokeWidth="3" strokeLinejoin="round" />
      <rect x="70" y="14" width="6" height="6" rx="2" fill="#78350F" />
      <path d="M36 62 Q58 58 70 36" fill="none" stroke="#FEF9C3" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  orange: (
    <>
      <path d="M50 22 Q54 12 62 12" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 22 Q34 12 30 24 Q42 28 50 22 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.2" />
      <circle cx="50" cy="54" r="30" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
      <circle cx="39" cy="52" r="3.5" fill="#1E293B" />
      <circle cx="61" cy="52" r="3.5" fill="#1E293B" />
      <path d="M44 61 Q50 66 56 61" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="65" cy="40" r="2.2" fill="#FED7AA" />
      <circle cx="70" cy="46" r="1.8" fill="#FED7AA" />
    </>
  ),
  grape: (
    <>
      <path d="M50 24 L50 13" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 20 Q66 10 70 22 Q58 28 50 20 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.2" />
      <circle cx="36" cy="38" r="11" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="50" cy="36" r="11" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="64" cy="38" r="11" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="42" cy="52" r="11" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="58" cy="52" r="11" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="50" cy="66" r="11" fill="#9333EA" stroke="#6B21A8" strokeWidth="2.5" />
      <circle cx="50" cy="78" r="9" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" />
    </>
  ),
  pear: (
    <>
      <path d="M50 20 L53 11" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <path d="M52 17 Q66 10 68 20 Q58 24 52 17 Z" fill="#22C55E" stroke="#166534" strokeWidth="2" />
      <path d="M50 20 C60 20 64 34 68 46 C76 58 76 82 50 82 C24 82 24 58 32 46 C36 34 40 20 50 20 Z" fill="#A3E635" stroke="#4D7C0F" strokeWidth="3" />
      <circle cx="41" cy="56" r="3.5" fill="#1E293B" />
      <circle cx="59" cy="56" r="3.5" fill="#1E293B" />
      <path d="M44 64 Q50 69 56 64" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  peach: (
    <>
      <path d="M50 22 Q68 10 72 24 Q60 30 50 22 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.2" />
      <path d="M50 28 C34 22 20 38 22 58 C24 74 44 82 50 84 C56 82 76 74 78 58 C80 38 66 22 50 28 Z" fill="#FDA4AF" stroke="#BE123C" strokeWidth="3" />
      <path d="M50 28 Q45 48 50 70" fill="none" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
      <circle cx="38" cy="52" r="3.4" fill="#1E293B" />
      <circle cx="62" cy="52" r="3.4" fill="#1E293B" />
      <path d="M44 61 Q50 66 56 61" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  watermelon: (
    <>
      <path d="M14 44 A36 36 0 0 0 86 44 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 44 A30 30 0 0 0 80 44 Z" fill="#DCFCE7" />
      <path d="M24 44 A26 26 0 0 0 76 44 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="2" />
      <circle cx="38" cy="54" r="2.4" fill="#1E293B" />
      <circle cx="50" cy="60" r="2.4" fill="#1E293B" />
      <circle cx="62" cy="54" r="2.4" fill="#1E293B" />
      <circle cx="45" cy="50" r="2.2" fill="#1E293B" />
      <circle cx="55" cy="50" r="2.2" fill="#1E293B" />
    </>
  ),
  strawberry: (
    <>
      <path d="M50 26 C30 26 22 44 30 64 C37 80 46 86 50 86 C54 86 63 80 70 64 C78 44 70 26 50 26 Z" fill="#E11D48" stroke="#881337" strokeWidth="3" />
      <path d="M32 28 L42 18 L50 26 L58 18 L68 28 L58 32 L50 28 L42 32 Z" fill="#22C55E" stroke="#166534" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="38" cy="48" r="2" fill="#FDE047" />
      <circle cx="62" cy="48" r="2" fill="#FDE047" />
      <circle cx="50" cy="42" r="2" fill="#FDE047" />
      <circle cx="42" cy="64" r="2" fill="#FDE047" />
      <circle cx="58" cy="64" r="2" fill="#FDE047" />
      <circle cx="50" cy="74" r="2" fill="#FDE047" />
    </>
  ),
  red: <PaintSplash fill="#EF4444" stroke="#991B1B" />,
  blue: <PaintSplash fill="#3B82F6" stroke="#1E40AF" />,
  yellow: <PaintSplash fill="#FACC15" stroke="#A16207" />,
  green: <PaintSplash fill="#22C55E" stroke="#166534" />,
  pink: <PaintSplash fill="#F472B6" stroke="#9D174D" cheek="#F43F5E" />,
  purple: <PaintSplash fill="#A855F7" stroke="#6B21A8" />,
  black: <PaintSplash fill="#1E293B" stroke="#0F172A" />,
  white: <PaintSplash fill="#FFFFFF" stroke="#64748B" outlineOnly />,
};
