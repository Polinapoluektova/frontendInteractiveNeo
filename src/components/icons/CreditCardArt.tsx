import type { SVGProps } from 'react';

const CARD_W = 378;
const CARD_H = 225;

interface CardDot {
  x: number;
  y: number;
  r: number;
  fill: string;
  opacity: number;
  heat: number;
}

const BASE_DOT_COLOR = '#2c2f8a';

/**
 * Создаёт точечные неоновые волны для изображения кредитной карты в главном баннере
 * Четыре волнообразные линии (верхняя левая дуга, диагональный изгиб,
 * правая дуга и нижняя волна) формируют равномерную сетку точек:
 * чем ближе точка к линии, тем ярче, крупнее и насыщеннее её цвет.
 */
function buildDots(): CardDot[] {
  const dots: CardDot[] = [];
  const step = 7.5;
  const pad = 3.6;

  for (let x = pad; x <= CARD_W - 2; x += step) {
    for (let y = pad; y <= CARD_H - 1; y += step) {
      let heat = 0;
      let fill = BASE_DOT_COLOR;

      const consider = (intensity: number, color: string) => {
        if (intensity > heat) {
          heat = intensity;
          fill = color;
        }
      };

      // 1. Верхняя левая дуга: переход от пурпурного через фиолетовый и голубой к синему.
      if (x <= 262) {
        const crest = x <= 128 ? 20 + 0.00205 * (x - 128) ** 2 : 20 + 0.0072 * (x - 128) ** 2;
        const d = Math.abs(y - crest);
        const strength = Math.exp(-(d * d) / (2 * 10.5 * 10.5)) * 0.98;
        const color =
          x < 62
            ? '#c62bc6'
            : x < 100
              ? '#8a45ee'
              : x < 146
                ? '#25d9ff'
                : x < 196
                  ? '#2da8ff'
                  : x < 236
                    ? '#3c5cf0'
                    : '#4c2fd4';
        consider(strength, color);
      }

      // 2. Диагональная линия от левого края к нижнему правому углу.
      if (x <= 300) {
        const fold = 58 + 0.455 * x;
        const d = Math.abs(y - fold);
        const boost = x > 90 && x < 245 ? 1 : 0.72;
        const strength = Math.exp(-(d * d) / (2 * 8.2 * 8.2)) * boost;
        const color =
          x < 62
            ? '#7c3be0'
            : x < 112
              ? '#38d6f2'
              : x < 188
                ? '#3ff0e6'
                : x < 248
                  ? '#2fc7f6'
                  : '#3558ea';
        consider(strength, color);
      }

      // 3. Правая дуга.
      if (x >= 186) {
        const dome = 105 - 23 * Math.sin((Math.PI * (x - 196)) / 182);
        const d = Math.abs(y - dome);
        const strength = Math.exp(-(d * d) / (2 * 15 * 15)) * 0.96;
        const color = x < 238 ? '#2bd4ff' : x < 300 ? '#2ba3fb' : x < 346 ? '#3369ef' : '#3c46d8';
        consider(strength, color);
      }

      // 4. Нижняя волна в правой части карты.
      if (x >= 205) {
        const wave = 206 - 16 * Math.sin((Math.PI * (x - 220)) / 158);
        const d = Math.abs(y - wave);
        const strength = Math.exp(-(d * d) / (2 * 9.5 * 9.5)) * 0.92;
        consider(strength, x < 276 ? '#2cdbe2' : '#2a86ee');
      }

      const base = x < 200 ? 0.34 : 0.3;
      const color = heat > 0.08 ? fill : BASE_DOT_COLOR;
      const opacity = Math.min(1, base + heat * 0.72);
      const r = 1.55 + heat * 1.2;

      dots.push({ x, y, r, fill: color, opacity, heat });
    }
  }

  return dots;
}

const CARD_DOTS = buildDots();
const GLOW_DOTS = CARD_DOTS.filter((dot) => dot.heat > 0.34);

// точечные неоновые волны для кредитной карты в главном баннере
export function CreditCardArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="hero-card__art"
      viewBox={`0 0 ${CARD_W} ${CARD_H}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient
          id="card-bottom-shade"
          x1="0"
          y1="90"
          x2="0"
          y2="225"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#02030a" stopOpacity="0" />
          <stop offset="1" stopColor="#02030a" stopOpacity="0.5" />
        </linearGradient>
        <filter id="card-dot-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <rect width={CARD_W} height={CARD_H} fill="#04050c" />

      <g filter="url(#card-dot-glow)" opacity="0.62">
        {GLOW_DOTS.map((dot) => (
          <circle
            key={`g-${dot.x}-${dot.y}`}
            cx={dot.x}
            cy={dot.y}
            r={dot.r * 1.15}
            fill={dot.fill}
            opacity={Math.min(1, dot.heat)}
          />
        ))}
      </g>

      <g>
        {CARD_DOTS.map((dot) => (
          <circle
            key={`d-${dot.x}-${dot.y}`}
            cx={dot.x}
            cy={dot.y}
            r={dot.r}
            fill={dot.fill}
            opacity={Number(dot.opacity.toFixed(2))}
          />
        ))}
      </g>

      {/* Затемнение в нижней части карты => текст на ней читаемый */}
      <rect width={CARD_W} height={CARD_H} fill="url(#card-bottom-shade)" />
    </svg>
  );
}
