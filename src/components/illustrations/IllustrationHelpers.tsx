export function PaintSplash({
  fill,
  stroke,
  cheek = '#FDA4AF',
  outlineOnly = false,
}: {
  fill: string;
  stroke: string;
  cheek?: string;
  outlineOnly?: boolean;
}) {
  return (
    <>
      {outlineOnly && (
        <circle cx="50" cy="50" r="42" fill="#BAE6FD" stroke="#7DD3FC" strokeWidth="3" />
      )}
      <path
        d="M50 14 C62 14, 67 22, 74 22 C83 22, 87 31, 83 40 C89 47, 88 59, 80 65 C82 75, 73 84, 63 81 C57 88, 43 88, 37 81 C27 84, 18 75, 20 65 C12 59, 11 47, 17 40 C13 31, 17 22, 26 22 C33 22, 38 14, 50 14 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="48" r="3.8" fill={fill === '#1E293B' ? '#FFFFFF' : '#1E293B'} />
      <circle cx="61" cy="48" r="3.8" fill={fill === '#1E293B' ? '#FFFFFF' : '#1E293B'} />
      <circle cx="40.2" cy="46.7" r="1.2" fill={fill === '#1E293B' ? '#1E293B' : '#FFFFFF'} />
      <circle cx="62.2" cy="46.7" r="1.2" fill={fill === '#1E293B' ? '#1E293B' : '#FFFFFF'} />
      <ellipse cx="33" cy="55" rx="4" ry="2.5" fill={cheek} opacity="0.7" />
      <ellipse cx="67" cy="55" rx="4" ry="2.5" fill={cheek} opacity="0.7" />
      <path
        d="M44 56 Q50 62 56 56"
        fill="none"
        stroke={fill === '#1E293B' ? '#FFFFFF' : '#1E293B'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  );
}

export function NumberBadge({
  digit,
  color,
  bg,
  count,
}: {
  digit: string;
  color: string;
  bg: string;
  count: number;
}) {
  const cols = count <= 5 ? count : Math.ceil(count / 2);
  const rows = count <= 5 ? 1 : 2;
  const startX = 50 - ((cols - 1) * 11) / 2;
  return (
    <>
      <circle cx="50" cy="43" r="31" fill={bg} stroke={color} strokeWidth="3.5" />
      <text
        x="50"
        y="55"
        textAnchor="middle"
        fontSize={digit.length > 1 ? '34' : '40'}
        fontWeight="900"
        fill={color}
      >
        {digit}
      </text>
      {Array.from({ length: count }).map((_, idx) => {
        const col = rows === 1 ? idx : idx % cols;
        const row = rows === 1 ? 0 : Math.floor(idx / cols);
        const cx = startX + col * 11;
        const cy = rows === 1 ? 84 : 81 + row * 9;
        return <circle key={idx} cx={cx} cy={cy} r="3.4" fill={color} />;
      })}
    </>
  );
}

export function ShapeSmile({ y = 52, light = false }: { y?: number; light?: boolean }) {
  const ink = light ? '#FFFFFF' : '#1E293B';
  return (
    <>
      <circle cx="41" cy={y - 3} r="3.2" fill={ink} />
      <circle cx="59" cy={y - 3} r="3.2" fill={ink} />
      <path
        d={`M44 ${y + 5} Q50 ${y + 11} 56 ${y + 5}`}
        fill="none"
        stroke={ink}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </>
  );
}

export function PersonBadge({
  hair,
  skin = '#FDE68A',
  shirt,
  glasses = false,
  bow = false,
  mustache = false,
  pacifier = false,
}: {
  hair: string;
  skin?: string;
  shirt: string;
  glasses?: boolean;
  bow?: boolean;
  mustache?: boolean;
  pacifier?: boolean;
}) {
  return (
    <>
      <path d="M22 86 C22 68 34 62 50 62 C66 62 78 68 78 86 Z" fill={shirt} stroke="#334155" strokeWidth="3" />
      <circle cx="50" cy="42" r="24" fill={skin} stroke="#92400E" strokeWidth="2.8" />
      <path
        d="M26 40 C26 20 38 14 50 14 C62 14 74 20 74 40 C68 30 58 26 50 26 C42 26 32 30 26 40 Z"
        fill={hair}
        stroke="#334155"
        strokeWidth="2.4"
      />
      {bow && <circle cx="68" cy="22" r="6" fill="#F43F5E" stroke="#9F1239" strokeWidth="2" />}
      <circle cx="41" cy="43" r="3" fill="#1E293B" />
      <circle cx="59" cy="43" r="3" fill="#1E293B" />
      {glasses && (
        <>
          <circle cx="41" cy="43" r="7" fill="none" stroke="#334155" strokeWidth="2.2" />
          <circle cx="59" cy="43" r="7" fill="none" stroke="#334155" strokeWidth="2.2" />
          <line x1="48" y1="43" x2="52" y2="43" stroke="#334155" strokeWidth="2.2" />
        </>
      )}
      {mustache && (
        <path d="M40 52 Q45 48 50 52 Q55 48 60 52" fill="none" stroke={hair} strokeWidth="3.5" strokeLinecap="round" />
      )}
      {pacifier ? (
        <circle cx="50" cy="54" r="5" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
      ) : (
        <path d="M43 54 Q50 59 57 54" fill="none" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
      )}
    </>
  );
}
