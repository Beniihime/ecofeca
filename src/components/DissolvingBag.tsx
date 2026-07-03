import { motion } from 'framer-motion';

/* Хореография: пакет падает в воду (~1.6 c) → всплеск → фоновые циклы */
const LAND = 1.55; // момент приводнения
const AMBIENT = LAND + 0.5; // старт постоянных циклов

const DROPS = [
  { x: 142, delay: 0, size: 1 },
  { x: 168, delay: 0.7, size: 0.8 },
  { x: 192, delay: 1.3, size: 1.1 },
  { x: 214, delay: 1.9, size: 0.75 },
];

const SPARKLES = [
  { cx: 92, cy: 120, delay: 0 },
  { cx: 276, cy: 150, delay: 1.1 },
  { cx: 262, cy: 84, delay: 2.3 },
];

/* Разлетающиеся капли всплеска: угол → смещение */
const SPLASH = [
  { dx: -70, dy: -46, scale: 1 },
  { dx: -40, dy: -66, scale: 0.8 },
  { dx: 0, dy: -78, scale: 1.1 },
  { dx: 40, dy: -66, scale: 0.85 },
  { dx: 70, dy: -46, scale: 1 },
  { dx: -95, dy: -20, scale: 0.7 },
  { dx: 95, dy: -20, scale: 0.7 },
];

export function DissolvingBag() {
  return (
    <div
      className="flex justify-center"
      role="img"
      aria-label="Водорастворимый пакет падает в воду и растворяется"
    >
      <svg
        viewBox="0 0 360 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-auto w-[min(300px,78vw)] drop-shadow-[0_20px_35px_rgba(95,168,196,0.25)] md:w-[min(380px,82vw)]"
      >
        <defs>
          <linearGradient id="film" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#EDF7FA" />
            <stop offset="0.55" stopColor="#D9EEF5" />
            <stop offset="1" stopColor="#BFE3EC" />
          </linearGradient>
          <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9FD4E4" />
            <stop offset="1" stopColor="#7FC4D8" />
          </linearGradient>
          {/* Диагональный бегущий блик: узкая белая полоса внутри градиента,
              сам градиент ездит по пакету через SMIL animateTransform */}
          <linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="90" y1="270" x2="290" y2="80">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.47" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="0.53" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.66" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0.5" />
            <stop offset="0.74" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-260 0; 300 0; 300 0"
              keyTimes="0; 0.42; 1"
              dur="5.2s"
              begin="2.7s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        {/* Вода */}
        <motion.ellipse
          cx="180"
          cy="352"
          rx="152"
          ry="36"
          fill="url(#pool)"
          opacity="0.4"
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
        <motion.ellipse
          cx="180"
          cy="352"
          rx="112"
          ry="25"
          fill="#7FC4D8"
          opacity="0.5"
          animate={{ scaleX: [1, 1.04, 1], scaleY: [1, 0.94, 1] }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: AMBIENT }}
        />

        {/* Разовая большая волна при приводнении */}
        <motion.ellipse
          cx="180"
          cy="352"
          rx="100"
          ry="21"
          stroke="#5FA8C4"
          strokeWidth="4"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={{ scale: 0.25, opacity: 0 }}
          animate={{ scale: [0.25, 1.7], opacity: [0.9, 0] }}
          transition={{ duration: 1, ease: 'easeOut', delay: LAND }}
        />

        {/* Постоянные круги на воде */}
        {[0, 0.9, 1.8].map((delay) => (
          <motion.ellipse
            key={delay}
            cx="180"
            cy="352"
            rx="92"
            ry="19"
            stroke="#5FA8C4"
            strokeWidth="2.5"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: [0.35, 1.45], opacity: [0.7, 0] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: 'easeOut', delay: AMBIENT + delay }}
          />
        ))}

        {/* Всплеск — разовый веер капель */}
        <g fill="#7FC4D8">
          {SPLASH.map((s, i) => (
            <motion.circle
              key={i}
              cx="180"
              cy="340"
              r={5 * s.scale}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: s.dx, y: [0, s.dy, s.dy + 34], opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.75, ease: 'easeOut', delay: LAND + i * 0.02 }}
            />
          ))}
        </g>

        {/* Пакет: падение с прыжком и squash-and-stretch */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          initial={{ y: -370, scaleY: 1.06, scaleX: 0.96, opacity: 0 }}
          animate={{
            y: [-370, 0, -30, 0],
            scaleY: [1.08, 0.8, 1.06, 1],
            scaleX: [0.95, 1.12, 0.97, 1],
            opacity: [0, 1, 1, 1],
          }}
          transition={{ duration: 1.25, delay: 0.5, times: [0, 0.5, 0.75, 1], ease: 'easeOut' }}
        >
          {/* Постоянное покачивание — стартует после приводнения */}
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: '50% 15%' }}
            animate={{ rotate: [0, -1.4, 1.4, 0], y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: AMBIENT }}
          >
            <path
              d="M110 96 Q108 88 116 86 L244 86 Q252 88 250 96 L258 244
                 Q259 262 252 268 L234 282 L206 270 L180 284 L154 270 L126 282 L108 268
                 Q101 262 102 244 Z"
              fill="url(#film)"
              stroke="#5FA8C4"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Глянцевый блик по форме пакета */}
            <path
              d="M110 96 Q108 88 116 86 L244 86 Q252 88 250 96 L258 244
                 Q259 262 252 268 L234 282 L206 270 L180 284 L154 270 L126 282 L108 268
                 Q101 262 102 244 Z"
              fill="url(#sheen)"
            />
            {/* Ручка */}
            <rect x="152" y="98" width="56" height="18" rx="9" fill="#FAF6EE" stroke="#5FA8C4" strokeWidth="3.5" />
            {/* Статичные мягкие отсветы плёнки */}
            <path
              d="M134 134 Q160 112 204 114"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
            <path d="M146 158 L216 140" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
            {/* Лапка */}
            <g fill="#2F7A3D" opacity="0.92">
              <ellipse cx="180" cy="208" rx="17" ry="14" />
              <ellipse cx="158" cy="188" rx="7" ry="9" />
              <ellipse cx="173" cy="180" rx="7" ry="9" />
              <ellipse cx="189" cy="181" rx="7" ry="9" />
              <ellipse cx="203" cy="190" rx="7" ry="9" />
            </g>
          </motion.g>
        </motion.g>

        {/* Искры чистоты */}
        {SPARKLES.map((s) => (
          <motion.path
            key={s.cx}
            d={`M${s.cx} ${s.cy - 9} L${s.cx + 2.5} ${s.cy - 2.5} L${s.cx + 9} ${s.cy} L${s.cx + 2.5} ${s.cy + 2.5} L${s.cx} ${s.cy + 9} L${s.cx - 2.5} ${s.cy + 2.5} L${s.cx - 9} ${s.cy} L${s.cx - 2.5} ${s.cy - 2.5} Z`}
            fill="#8FBF6B"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scale: [0, 1, 0], rotate: [0, 45], opacity: [0, 0.9, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: AMBIENT + 0.4 + s.delay,
              ease: 'easeInOut',
              repeatDelay: 1.4,
            }}
          />
        ))}

        {/* Капли — нижний край растворяется */}
        <g fill="#7FC4D8">
          {DROPS.map(({ x, delay, size }) => (
            <motion.path
              key={x}
              d={`M${x} 292 q${9 * size} ${15 * size} 0 ${23 * size} q-${9 * size} -${8 * size} 0 -${23 * size}`}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: [0, 58], opacity: [0, 0.9, 0.7, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeIn', delay: AMBIENT + delay }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
