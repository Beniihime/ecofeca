import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function Leaf({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
      <path d="M12 2 C18 6 20 12 17 18 C14 22 8 22 6 18 C3 12 6 6 12 2 Z M12 5 L12 19" />
      <path d="M12 5 L12 19 M12 9 L9 12 M12 12 L15 15" stroke="#faf6ee" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

interface FloatingLeavesProps {
  /** Позиции в процентах контейнера */
  spots: Array<{ top: string; left: string; size: number; duration: number; delay?: number }>;
}

/** Депт-слой 2/5: медленно дрейфующие листья на фоне секции */
export function FloatingLeaves({ spots }: FloatingLeavesProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {spots.map((spot, i) => (
        <motion.div
          key={i}
          className={i % 2 === 0 ? 'absolute text-leaf/40' : 'absolute text-moss/25'}
          style={{ top: spot.top, left: spot.left }}
          animate={{ y: [0, -18, 0], rotate: [0, i % 2 === 0 ? 14 : -12, 0] }}
          transition={{
            duration: spot.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: spot.delay ?? 0,
          }}
        >
          <Leaf size={spot.size} />
        </motion.div>
      ))}
    </div>
  );
}

/** Депт-слой 0/1: мягкие размытые пятна атмосферы */
export function AtmosphereBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -top-24 -left-24 size-[420px] rounded-full bg-leaf/20 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-32 bottom-0 size-[380px] rounded-full bg-water/25 blur-3xl"
        animate={{ x: [0, -26, 0], y: [0, -16, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
    </div>
  );
}

/** Карточка с 3D-наклоном за курсором */
export function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Заголовок секции с masked line reveal (выезжает из-под маски) */
export function RevealTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden">
      <motion.h2
        className={`section-title ${className}`}
        initial={{ y: '105%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.h2>
    </span>
  );
}
