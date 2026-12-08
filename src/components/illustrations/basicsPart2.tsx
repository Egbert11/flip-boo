import type { ReactNode } from 'react';
import { NumberBadge, ShapeSmile } from './IllustrationHelpers';

export const BASICS_PART_2: Record<
  | 'one' | 'two' | 'three' | 'four' | 'five' | 'six' | 'seven' | 'eight' | 'nine' | 'ten'
  | 'circle' | 'square' | 'triangle' | 'heart' | 'diamond' | 'oval'
  | 'sun' | 'moon' | 'star' | 'cloud' | 'rain' | 'snow' | 'tree' | 'flower' | 'rainbow',
  ReactNode
> = {
  one: <NumberBadge digit="1" color="#EF4444" bg="#FEE2E2" count={1} />,
  two: <NumberBadge digit="2" color="#F97316" bg="#FFEDD5" count={2} />,
  three: <NumberBadge digit="3" color="#CA8A04" bg="#FEF9C3" count={3} />,
  four: <NumberBadge digit="4" color="#16A34A" bg="#DCFCE7" count={4} />,
  five: <NumberBadge digit="5" color="#0891B2" bg="#CFFAFE" count={5} />,
  six: <NumberBadge digit="6" color="#2563EB" bg="#DBEAFE" count={6} />,
  seven: <NumberBadge digit="7" color="#4F46E5" bg="#E0E7FF" count={7} />,
  eight: <NumberBadge digit="8" color="#7C3AED" bg="#EDE9FE" count={8} />,
  nine: <NumberBadge digit="9" color="#DB2777" bg="#FCE7F3" count={9} />,
  ten: <NumberBadge digit="10" color="#E11D48" bg="#FFE4E6" count={10} />,

  circle: (
    <>
      <circle cx="50" cy="50" r="34" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3.5" />
      <ShapeSmile y={50} />
    </>
  ),
  square: (
    <>
      <rect x="18" y="18" width="64" height="64" rx="8" fill="#4ADE80" stroke="#166534" strokeWidth="3.5" />
      <ShapeSmile y={50} />
    </>
  ),
  triangle: (
    <>
      <polygon points="50,14 86,82 14,82" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
      <ShapeSmile y={60} />
    </>
  ),
  heart: (
    <>
      <path
        d="M50 84 C20 64 12 44 18 30 C24 18 40 18 50 32 C60 18 76 18 82 30 C88 44 80 64 50 84 Z"
        fill="#FB7185"
        stroke="#BE123C"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <ShapeSmile y={48} />
    </>
  ),
  diamond: (
    <>
      <polygon points="50,12 84,50 50,88 16,50" fill="#C084FC" stroke="#6B21A8" strokeWidth="3.5" strokeLinejoin="round" />
      <ShapeSmile y={50} />
    </>
  ),
  oval: (
    <>
      <ellipse cx="50" cy="50" rx="38" ry="26" fill="#F472B6" stroke="#9D174D" strokeWidth="3.5" />
      <ShapeSmile y={50} />
    </>
  ),

  sun: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="10"
          x2="50"
          y2="18"
          transform={`rotate(${deg} 50 50)`}
          stroke="#F59E0B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      ))}
      <circle cx="50" cy="50" r="24" fill="#FDE047" stroke="#D97706" strokeWidth="3" />
      <ShapeSmile y={50} />
    </>
  ),
  moon: (
    <>
      <path
        d="M64 18 C42 20 26 38 28 60 C30 78 48 88 68 82 C52 80 42 66 44 48 C46 34 54 24 64 18 Z"
        fill="#FDE047"
        stroke="#CA8A04"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="68" cy="34" r="3" fill="#FBBF24" />
      <circle cx="76" cy="48" r="2.2" fill="#FBBF24" />
    </>
  ),
  star: (
    <>
      <polygon
        points="50,12 61,36 88,40 68,58 73,85 50,72 27,85 32,58 12,40 39,36"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ShapeSmile y={52} />
    </>
  ),
  cloud: (
    <>
      <path
        d="M26 70 L74 70 C83 70 88 63 88 55 C88 47 81 41 73 41 C71 29 60 22 48 24 C38 25 31 32 29 41 C20 42 13 49 13 57 C13 64 19 70 26 70 Z"
        fill="#E0F2FE"
        stroke="#0284C7"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ShapeSmile y={52} />
    </>
  ),
  rain: (
    <>
      <path
        d="M26 56 L74 56 C82 56 86 50 86 43 C86 36 80 31 73 31 C71 21 61 15 50 17 C40 18 33 24 31 32 C23 33 16 39 16 46 C16 52 20 56 26 56 Z"
        fill="#CBD5E1"
        stroke="#475569"
        strokeWidth="3"
      />
      <path d="M32 66 L28 76 M50 66 L46 78 M68 66 L64 76 M41 76 L37 86 M59 76 L55 86" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  snow: (
    <>
      <line x1="50" y1="14" x2="50" y2="86" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="19" y1="32" x2="81" y2="68" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="81" y1="32" x2="19" y2="68" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
    </>
  ),
  tree: (
    <>
      <rect x="43" y="60" width="14" height="26" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
      <circle cx="34" cy="48" r="18" fill="#22C55E" stroke="#166534" strokeWidth="2.8" />
      <circle cx="66" cy="48" r="18" fill="#22C55E" stroke="#166534" strokeWidth="2.8" />
      <circle cx="50" cy="30" r="21" fill="#4ADE80" stroke="#166534" strokeWidth="2.8" />
    </>
  ),
  flower: (
    <>
      <line x1="50" y1="54" x2="50" y2="88" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
      <path d="M50 74 Q66 64 68 74 Q58 82 50 74 Z" fill="#4ADE80" stroke="#166534" strokeWidth="2" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx="50"
          cy="22"
          r="11"
          transform={`rotate(${deg} 50 40)`}
          fill="#F472B6"
          stroke="#BE185D"
          strokeWidth="2.4"
        />
      ))}
      <circle cx="50" cy="40" r="11" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
    </>
  ),
  rainbow: (
    <>
      <path d="M14 68 A36 36 0 0 1 86 68" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M20 68 A30 30 0 0 1 80 68" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
      <path d="M26 68 A24 24 0 0 1 74 68" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
      <path d="M32 68 A18 18 0 0 1 68 68" fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
      <circle cx="20" cy="70" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
      <circle cx="80" cy="70" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    </>
  ),
};
