// 고구마마켓 마스코트: 밀짚모자를 쓰고 삼지창을 든 고구마 🍠
type Props = {
  size?: number;
  className?: string;
};

export default function Character({ size = 120, className }: Props) {
  const height = Math.round((size * 260) / 240);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 240 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="밀짚모자를 쓰고 삼지창을 든 고구마 마스코트"
    >
      <defs>
        <linearGradient id="sp-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A85C82" />
          <stop offset="1" stopColor="#7A3B5B" />
        </linearGradient>
        <linearGradient id="sp-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0D488" />
          <stop offset="1" stopColor="#D9B45A" />
        </linearGradient>
        <linearGradient id="sp-trident" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C75A" />
          <stop offset="1" stopColor="#D19A2E" />
        </linearGradient>
      </defs>

      {/* 삼지창 (몸통 뒤) */}
      <rect x="192" y="70" width="9" height="172" rx="4.5" fill="#8A5A2B" />
      <rect x="194.5" y="70" width="3" height="172" rx="1.5" fill="#A6733A" />
      <path
        d="M180 68 L180 40 Q182 30 184 40 L184 68 Z"
        fill="url(#sp-trident)"
        stroke="#C6912E"
        strokeWidth="1.5"
      />
      <path
        d="M192 68 L192 28 Q196.5 16 201 28 L201 68 Z"
        fill="url(#sp-trident)"
        stroke="#C6912E"
        strokeWidth="1.5"
      />
      <path
        d="M209 68 L209 40 Q211 30 213 40 L213 68 Z"
        fill="url(#sp-trident)"
        stroke="#C6912E"
        strokeWidth="1.5"
      />
      <rect
        x="176"
        y="65"
        width="41"
        height="9"
        rx="4.5"
        fill="url(#sp-trident)"
        stroke="#C6912E"
        strokeWidth="1.5"
      />

      {/* 발 */}
      <ellipse cx="102" cy="232" rx="13" ry="7" fill="#6E3350" />
      <ellipse cx="140" cy="232" rx="13" ry="7" fill="#6E3350" />

      {/* 몸통 (고구마) */}
      <path
        d="M120 74 C160 68 180 112 170 154 C163 194 146 226 118 228 C90 230 70 200 68 160 C66 116 80 80 120 74 Z"
        fill="url(#sp-body)"
        stroke="#6E3350"
        strokeWidth="2"
      />
      {/* 배 하이라이트 */}
      <ellipse cx="104" cy="150" rx="30" ry="52" fill="#B76B90" opacity="0.35" />
      {/* 고구마 껍질 점들 */}
      <ellipse cx="150" cy="118" rx="3" ry="5" fill="#6E3350" opacity="0.45" />
      <ellipse cx="86" cy="196" rx="3" ry="5" fill="#6E3350" opacity="0.45" />
      <ellipse cx="140" cy="202" rx="2.5" ry="4" fill="#6E3350" opacity="0.45" />

      {/* 왼팔 */}
      <path
        d="M78 168 Q64 176 58 190"
        fill="none"
        stroke="#7A3B5B"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <circle cx="57" cy="192" r="8" fill="#8E4A6B" stroke="#6E3350" strokeWidth="1.5" />

      {/* 오른팔 (삼지창 잡은 손) */}
      <path
        d="M158 150 Q180 142 195 152"
        fill="none"
        stroke="#7A3B5B"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <circle cx="196" cy="153" r="10" fill="#8E4A6B" stroke="#6E3350" strokeWidth="1.5" />

      {/* 얼굴 */}
      <ellipse cx="103" cy="150" rx="7.5" ry="9.5" fill="#3A1E2E" />
      <ellipse cx="137" cy="150" rx="7.5" ry="9.5" fill="#3A1E2E" />
      <circle cx="105.5" cy="146.5" r="2.6" fill="#ffffff" />
      <circle cx="139.5" cy="146.5" r="2.6" fill="#ffffff" />
      <circle cx="86" cy="166" r="8" fill="#F49CB6" opacity="0.75" />
      <circle cx="154" cy="166" r="8" fill="#F49CB6" opacity="0.75" />
      <path
        d="M110 168 Q120 180 130 168"
        fill="none"
        stroke="#3A1E2E"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* 밀짚모자 */}
      <ellipse cx="120" cy="74" rx="78" ry="18" fill="url(#sp-hat)" stroke="#C6912E" strokeWidth="2" />
      <path d="M52 72 Q120 88 188 72" fill="none" stroke="#C6912E" strokeWidth="1.2" opacity="0.6" />
      <path
        d="M88 74 C90 40 150 40 152 74 Z"
        fill="url(#sp-hat)"
        stroke="#C6912E"
        strokeWidth="2"
      />
      {/* 모자 밴드 */}
      <path
        d="M89 70 C110 80 130 80 151 70 L152 76 C130 86 110 86 88 76 Z"
        fill="#9B4D72"
      />
    </svg>
  );
}
