import { useId, type SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps = {
  'aria-hidden': true,
  focusable: 'false',
} as const;

export function CardIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 24" width="34" height="26" fill="none" {...baseProps} {...props}>
      <rect x="1.5" y="3.5" width="29" height="18" rx="2.5" fill="#9aa6b6" />
      <rect x="1.5" y="7.5" width="29" height="4" fill="#7f8b9c" />
      <rect x="5" y="14.5" width="7" height="3.5" rx="1" fill="#cdd5df" />
      <circle cx="25.5" cy="16.2" r="1.4" fill="#cdd5df" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  const dots = [0, 1, 2, 3, 4].flatMap((column) =>
    [0, 1, 2].map((row) => (
      <circle
        key={`${column}-${row}`}
        cx={8 + column * 4}
        cy={12 + row * 4}
        r="1.25"
        fill="#eef1f5"
      />
    )),
  );

  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" {...baseProps} {...props}>
      <rect x="3" y="5" width="26" height="23" rx="3.5" fill="#8795a8" />
      <path d="M8 3v5M24 3v5" stroke="#8795a8" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="6.5" y="9.5" width="19" height="3.2" rx="1.2" fill="#aab5c4" />
      {dots}
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" {...baseProps} {...props}>
      <circle cx="16" cy="16" r="10.5" fill="#b6c3d3" />
      <circle cx="16" cy="16" r="10.5" stroke="#8fa0b4" strokeWidth="1.6" />
      <path d="M16 10v6.3l3.8 2.3" stroke="#6d8097" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M13 2.2h6M16 2.5v2.6M6.2 6.4l1.6 1.6M25.8 6.4l-1.6 1.6"
        stroke="#8fa0b4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 32" width="28" height="32" fill="none" {...baseProps} {...props}>
      <path
        d="M9 14V9.5a5 5 0 0 1 10 0V14"
        stroke="#8795a8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="4.5" y="14" width="19" height="14.5" rx="4" fill="#8795a8" />
      <circle cx="14" cy="20.2" r="1.8" fill="#c9d2dd" />
      <path d="M14 21v3" stroke="#c9d2dd" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" fill="none" {...baseProps} {...props}>
      <circle cx="9" cy="9" r="9" fill="#22a03c" />
      <path
        d="M5.2 9.2 7.9 11.8 12.9 6.4"
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrossCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" fill="none" {...baseProps} {...props}>
      <circle cx="9" cy="9" r="9" fill="#e2473a" />
      <path
        d="m6.2 6.2 5.6 5.6M11.8 6.2l-5.6 5.6"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 10" width="14" height="9" fill="none" {...baseProps} {...props}>
      <path
        d="m1.5 1.75 6.5 6.5 6.5-6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...baseProps} {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" {...baseProps} {...props}>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// иллюстрация подарочной коробки с конфетти для карточки предложения
export function GiftIllustration(props: IconProps) {
  const stars = [
    { x: 32, y: 24, s: 1 },
    { x: 137, y: 25, s: 1 },
    { x: 50, y: 47, s: 0.9 },
    { x: 122, y: 50, s: 0.8 },
    { x: 74, y: 36, s: 0.65 },
    { x: 108, y: 40, s: 0.65 },
    { x: 28, y: 52, s: 0.6 },
    { x: 140, y: 58, s: 0.6 },
  ];

  return (
    <svg viewBox="0 0 168 150" width="158" height="141" fill="none" {...baseProps} {...props}>
      <defs>
        <linearGradient
          id="gift-lid"
          x1="60"
          y1="84"
          x2="108"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffc24a" />
          <stop offset="1" stopColor="#f28a17" />
        </linearGradient>
        <linearGradient
          id="gift-body"
          x1="84"
          y1="102"
          x2="84"
          y2="146"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffb23c" />
          <stop offset="1" stopColor="#ef8414" />
        </linearGradient>
        <radialGradient id="gift-glow" cx="0.5" cy="0.42" r="0.6">
          <stop stopColor="#ffe9e6" />
          <stop offset="0.7" stopColor="#fff4f1" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff4f1" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* мягкое свечение за конфетти */}
      <ellipse cx="84" cy="62" rx="58" ry="52" fill="url(#gift-glow)" />

      {/* изогнутые ленты */}
      <path
        d="M18 30c5-10 13-16 24-17"
        stroke="#f4c64c"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path
        d="M126 13c11 1 19 7 24 17"
        stroke="#f4c64c"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path
        d="M27 73c3 7 8 11 15 13"
        stroke="#99d8b3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />
      <path
        d="M141 73c-3 7-8 11-15 13"
        stroke="#99d8b3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 5"
      />

      {/* звёздочки */}
      {stars.map(({ x, y, s }, index) => (
        <path
          key={index}
          d="M0-7 2.1-2.4 7-1.9 3.3 1.5l1 4.8L0 3.8-4.3 6.3l1-4.8L-7-1.9l4.9-.5z"
          transform={`translate(${x} ${y}) scale(${s})`}
          fill={index % 3 === 0 ? '#ffd24d' : '#ffdc6b'}
        />
      ))}

      {/* точки-конфетти */}
      <circle cx="58" cy="34" r="2.4" fill="#5a56c8" />
      <circle cx="88" cy="30" r="1.8" fill="#f4a53c" />
      <circle cx="104" cy="24" r="2" fill="#e96f7c" />
      <circle cx="120" cy="36" r="1.8" fill="#f0a23c" />
      <circle cx="42" cy="42" r="1.6" fill="#f0a23c" />
      <circle cx="66" cy="24" r="1.6" fill="#e96f7c" />
      <circle cx="96" cy="58" r="2.8" fill="#ffd98a" />
      <circle cx="52" cy="60" r="1.8" fill="#f7b36a" />

      {/* шарики */}
      <circle cx="73" cy="58" r="9.5" fill="#f57b7b" />
      <circle cx="70.5" cy="55.5" r="3" fill="#ff9e9e" opacity="0.7" />
      <circle cx="101" cy="72" r="9" fill="#f47171" />
      <circle cx="98.5" cy="69.5" r="2.8" fill="#ff9e9e" opacity="0.65" />
      <circle cx="60" cy="83" r="9.5" fill="#f47c7c" />
      <circle cx="57.5" cy="80.5" r="3" fill="#ff9e9e" opacity="0.65" />

      {/* корпус коробки */}
      <rect x="32" y="108" width="104" height="42" rx="3" fill="url(#gift-body)" />
      <rect x="73" y="108" width="22" height="42" fill="#ffc45a" opacity="0.55" />

      {/* крышка коробки */}
      <path d="M24 88h120l9 22H15z" fill="url(#gift-lid)" />
      <path d="M24 88h120l1.5 4H22.5z" fill="#ffd376" opacity="0.6" />
      <path d="M73 88h22l4 22H69z" fill="#ffd376" opacity="0.7" />
      <path d="M15 110h138v5H15z" fill="#e37a10" opacity="0.55" />
    </svg>
  );
}

export { CreditCardArt } from './CreditCardArt';

// логотип Neoflex
export function NeoflexLogo(props: IconProps) {
  const gradientId = useId().replace(/:/g, '');

  return (
    <svg viewBox="0 0 260 80" width="176" height="54" fill="none" {...baseProps} {...props}>
      <defs>
        <linearGradient
          id={gradientId}
          x1="185"
          y1="12"
          x2="233"
          y2="72"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#a51b83" />
          <stop offset="0.3" stopColor="#d52b83" />
          <stop offset="0.55" stopColor="#ec4770" />
          <stop offset="0.78" stopColor="#f27a35" />
          <stop offset="1" stopColor="#f5b52e" />
        </linearGradient>
      </defs>

      <text
        x="0"
        y="59"
        fill="#ffffff"
        fontFamily="Ubuntu, 'Segoe UI', Arial, sans-serif"
        fontSize="48"
        fontWeight="400"
        letterSpacing="-0.8"
      >
        Neofle
      </text>

      {/* знак Neoflex */}
      <g transform="translate(-34 0)">
        <g stroke={`url(#${gradientId})`} strokeWidth="9" strokeLinecap="round">
          {/* Левая верхняя ветвь */}
          <path d="M202 43 L184 27" />

          {/* Верхняя правая ветвь */}
          <path d="M202 43 L218 27 L234 10" />

          {/* Нижняя правая ветвь */}
          <path d="M202 43 L216 59 L227 73" />
        </g>

        {/* Нижняя левая ветвь */}
        <path d="M212 42 L196 58" />

        {/* Соединённые круглые элементы */}
        <g fill={`url(#${gradientId})`}>
          <circle cx="202" cy="43" r="9" />

          <circle cx="184" cy="27" r="7" />
          <circle cx="179" cy="23" r="4" />

          <circle cx="196" cy="58" r="7" />
          <circle cx="190" cy="64" r="4.5" />

          <circle cx="218" cy="27" r="7" />
          <circle cx="226" cy="18" r="5.5" />
          <circle cx="234" cy="10" r="4.5" />
          <circle cx="239" cy="5" r="3" />

          <circle cx="216" cy="59" r="7" />
          <circle cx="227" cy="73" r="4.5" />
          <circle cx="232" cy="78" r="2.5" />
        </g>
      </g>
    </svg>
  );
}
