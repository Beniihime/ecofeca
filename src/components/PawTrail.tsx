import { motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';

interface PawTrailProps {
  /** Количество следов */
  count?: number;
  className?: string;
  /** Наклон дорожки в градусах */
  tilt?: number;
  /** Цвет следов */
  tone?: string;
}

/** Дорожка появляющихся по очереди следов — «кто-то пробежал» */
export function PawTrail({ count = 6, className = '', tilt = -8, tone = 'text-moss/30' }: PawTrailProps) {
  return (
    <div
      className={`pointer-events-none flex items-end gap-5 ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <motion.span
          key={i}
          className={tone}
          style={{
            rotate: i % 2 === 0 ? 78 : 102,
            y: i % 2 === 0 ? 0 : -12,
          }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.9] }}
          transition={{
            duration: 4.5,
            times: [0, 0.12, 0.75, 1],
            repeat: Infinity,
            delay: i * 0.45,
            ease: 'easeOut',
          }}
        >
          <PawPrint size={i % 2 === 0 ? 22 : 19} fill="currentColor" strokeWidth={0} />
        </motion.span>
      ))}
    </div>
  );
}
