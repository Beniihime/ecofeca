import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Box,
  Building2,
  CalendarClock,
  Dog,
  Droplets,
  Fence,
  Hand,
  Leaf,
  Package,
  PackageCheck,
  PackageOpen,
  Recycle,
  Ruler,
  Sparkles,
  Timer,
  Waves,
} from 'lucide-react';
import { DissolvingBag } from './DissolvingBag';
import { AtmosphereBlobs, FloatingLeaves, RevealTitle, TiltCard } from './Decor';
import { PawTrail } from './PawTrail';
import { cardCascade, fadeUp, popIn, stagger, viewportOnce } from './anim';

/* ─── Hero: заголовок пословно + параллакс слоёв ─────── */

const TITLE_WORDS = ['Собрали.', 'Смыли.', 'Забыли.'];

const wordVariants = {
  hidden: { opacity: 0, y: 40, rotate: 2, filter: 'blur(10px)' },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, stiffness: 170, damping: 19, delay: 0.15 + i * 0.16 },
  }),
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Депт-параллакс: пакет (depth-3) уходит медленнее текста (depth-4)
  const bagY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Параллакс за курсором: пакет чуть следует, чипы — сильнее и в противофазе
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bagMX = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 60, damping: 18 });
  const bagMY = useSpring(useTransform(my, [-0.5, 0.5], [-9, 9]), { stiffness: 60, damping: 18 });
  const chipMX = useSpring(useTransform(mx, [-0.5, 0.5], [16, -16]), { stiffness: 60, damping: 18 });
  const chipMY = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-16 pb-24 max-md:pt-10 max-md:pb-16"
      id="top"
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <AtmosphereBlobs />
      <FloatingLeaves
        spots={[
          { top: '12%', left: '4%', size: 30, duration: 9 },
          { top: '68%', left: '10%', size: 22, duration: 11, delay: 1.5 },
          { top: '18%', left: '88%', size: 26, duration: 10, delay: 0.8 },
          { top: '78%', left: '92%', size: 20, duration: 12, delay: 2.2 },
        ]}
      />
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.span variants={fadeUp} className="eyebrow">
              Экологический набор для уборки за собаками
            </motion.span>
            <h1 className="mb-5 font-display text-[clamp(36px,5.5vw,60px)] leading-[1.08] font-bold tracking-tight">
              {TITLE_WORDS.map((word, i) => (
                <motion.span
                  key={word}
                  className={`inline-block ${i === 2 ? 'text-moss' : ''} ${i > 0 ? 'ml-[0.35em]' : ''}`}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="show"
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p variants={fadeUp} className="mb-8 max-w-[520px] text-[19px] text-ink-soft">
              Водорастворимый пакет и картонный совок в одном плоском наборе. Отходы — в
              канализацию, картон — в макулатуру. Мусорка больше не нужна.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary btn-shine"
                href="#how"
              >
                Как это работает
              </motion.a>
              <motion.a whileHover={{ y: -2 }} className="btn-ghost" href="#kit">
                Что внутри набора
              </motion.a>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-5 text-sm text-ink-soft">
              Опытная партия — 200 наборов. Скоро стендовые испытания и фокус-группы.
            </motion.p>
            <motion.div variants={fadeUp}>
              <PawTrail className="mt-8 max-md:hidden" count={7} />
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div className="relative max-md:mt-2" style={{ y: bagY, opacity: fade }}>
          <motion.div style={{ x: bagMX, y: bagMY }}>
            <DissolvingBag />
          </motion.div>
          {/* Плавающие чипы с фактами — появляются после приводнения пакета */}
          <motion.div style={{ x: chipMX, y: chipMY }} className="pointer-events-none absolute inset-0">
            <motion.div
              className="hero-chip top-[14%] -left-2 md:left-[2%]"
              initial={{ opacity: 0, x: -24, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 2.1, duration: 0.45 },
                x: { delay: 2.1, type: 'spring', stiffness: 200, damping: 16 },
                scale: { delay: 2.1, type: 'spring', stiffness: 200, damping: 16 },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.6 },
              }}
            >
              <Leaf className="size-4 text-moss" aria-hidden="true" />
              0% пластика
            </motion.div>
            <motion.div
              className="hero-chip right-0 bottom-[24%] md:right-[4%]"
              initial={{ opacity: 0, x: 24, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, 8, 0] }}
              transition={{
                opacity: { delay: 2.35, duration: 0.45 },
                x: { delay: 2.35, type: 'spring', stiffness: 200, damping: 16 },
                scale: { delay: 2.35, type: 'spring', stiffness: 200, damping: 16 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.9 },
              }}
            >
              <Timer className="size-4 text-water-deep" aria-hidden="true" />
              растворяется за 2–5 мин
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Шаги ───────────────────────────────────────────── */

const STEPS = [
  {
    icon: PackageOpen,
    title: 'Раскройте набор',
    text: 'Плоский набор толщиной до 5 мм раскладывается одним движением: картонная оболочка становится совком, внутри — водорастворимый пакет.',
  },
  {
    icon: Hand,
    title: 'Соберите одним движением',
    text: 'Жёсткий картон держит форму — руки не касаются ни содержимого, ни внешней поверхности пакета. Удобно и правой, и левой рукой.',
  },
  {
    icon: Waves,
    title: 'Смойте и сдайте в макулатуру',
    text: 'Закрытый пакет отправляется в унитаз и растворяется за 2–5 минут. Картонная оболочка — в контейнер для бумаги.',
  },
];

export function Steps() {
  return (
    <section className="relative bg-parchment py-22 max-md:py-15" id="how">
      <div className="wrap">
        <span className="eyebrow">Как это работает</span>
        <RevealTitle>Три шага — и никакого пакета в кармане до вечера</RevealTitle>
        <p className="section-lead">
          Обычный пакет после прогулки нужно нести до урны. Наш — растворяется в воде, поэтому весь
          цикл заканчивается дома или в ближайшем туалете.
        </p>
        <motion.div
          className="grid gap-7 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {STEPS.map((step, i) => (
            <motion.article
              key={step.title}
              variants={cardCascade}
              whileHover={{ y: -8, rotate: 0.5 }}
              className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-cream p-7 shadow-[0_4px_18px_rgba(59,46,35,0.05)]"
            >
              <motion.span
                className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-moss to-leaf"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                aria-hidden="true"
              />
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex size-9 items-center justify-center rounded-full bg-moss font-display text-sm font-bold text-cream"
                  aria-hidden="true"
                >
                  {i + 1}
                </div>
                <step.icon
                  className="size-6 text-moss transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mb-2 font-display text-lg font-bold">{step.title}</h3>
              <p className="text-[15px] text-ink-soft">{step.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Формула ────────────────────────────────────────── */

const FORMULA_CARD =
  'mx-auto mb-3.5 flex size-[clamp(120px,18vw,180px)] items-center justify-center rounded-3xl';

export function Formula() {
  return (
    <section className="py-22 max-md:py-15" id="kit">
      <div className="wrap">
        <span className="eyebrow">Что внутри</span>
        <RevealTitle>Простая формула набора</RevealTitle>
        <motion.div
          className="mt-5 flex flex-wrap items-center justify-center gap-[clamp(12px,3vw,32px)] max-md:flex-col max-md:gap-3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div variants={popIn} className="text-center">
            <div className={`${FORMULA_CARD} border-2 border-water bg-water-pale`}>
              <svg viewBox="0 0 100 100" aria-hidden="true" className="size-[64%]">
                <path
                  d="M28 26 L72 26 L76 78 Q76 84 70 84 L30 84 Q24 84 24 78 Z"
                  fill="#FFFFFF"
                  stroke="#5FA8C4"
                  strokeWidth="4"
                />
                <rect x="40" y="32" width="20" height="8" rx="4" fill="none" stroke="#5FA8C4" strokeWidth="3" />
                <path d="M34 48 L58 42" stroke="#7FC4D8" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <span className="block max-w-[180px] text-sm font-medium text-ink-soft">
              Водорастворимый пакет — плёнка 20–40 мкм
            </span>
          </motion.div>
          <motion.div
            variants={popIn}
            className="font-display text-[clamp(28px,4vw,44px)] font-bold text-moss"
            aria-hidden="true"
          >
            +
          </motion.div>
          <motion.div variants={popIn} className="text-center">
            <div className={`${FORMULA_CARD} border-2 border-kraft bg-[#eeddc2]`}>
              <svg viewBox="0 0 100 100" aria-hidden="true" className="size-[64%]">
                <rect x="24" y="24" width="52" height="56" rx="10" fill="#D9B98C" stroke="#B8935F" strokeWidth="4" />
                <g fill="#3B2E23">
                  <ellipse cx="44" cy="56" rx="7" ry="6" />
                  <ellipse cx="36" cy="47" rx="3" ry="4" />
                  <ellipse cx="43" cy="44" rx="3" ry="4" />
                  <ellipse cx="50" cy="46" rx="3" ry="4" />
                  <ellipse cx="62" cy="44" rx="7" ry="6" transform="rotate(15 62 44)" />
                </g>
              </svg>
            </div>
            <span className="block max-w-[180px] text-sm font-medium text-ink-soft">
              Картонная оболочка-совок из вторсырья
            </span>
          </motion.div>
          <motion.div
            variants={popIn}
            className="font-display text-[clamp(28px,4vw,44px)] font-bold text-moss"
            aria-hidden="true"
          >
            =
          </motion.div>
          <motion.div variants={popIn} className="text-center">
            <motion.div
              className={`${FORMULA_CARD} border-2 border-moss bg-cream`}
              animate={{ boxShadow: [
                '0 10px 28px rgba(47,122,61,0.14)',
                '0 10px 36px rgba(47,122,61,0.30)',
                '0 10px 28px rgba(47,122,61,0.14)',
              ] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true" className="size-[64%]">
                <path
                  d="M26 30 L74 30 L78 76 Q78 84 70 84 L30 84 Q22 84 22 76 Z"
                  fill="#D9EEF5"
                  stroke="#2F7A3D"
                  strokeWidth="4"
                />
                <rect x="40" y="36" width="20" height="8" rx="4" fill="#FAF6EE" stroke="#2F7A3D" strokeWidth="3" />
                <path d="M36 60 Q50 50 64 60" stroke="#2F7A3D" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M50 46 L50 56" stroke="#2F7A3D" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </motion.div>
            <span className="block max-w-[180px] text-sm font-medium text-ink-soft">
              ЭкоФека — чисто, гигиенично, без пластика
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Материалы: два потока переработки ──────────────── */

const STREAMS = [
  {
    title: 'Внутренний пакет',
    badge: 'поток · канализация',
    slide: -40,
    accent: 'text-water-deep',
    badgeCls: 'bg-water-pale text-water-deep',
    iconBg: 'bg-water-pale border-water',
    line: 'bg-water',
    card: 'border border-water/60 bg-gradient-to-b from-water-pale/50 to-transparent',
    stages: [
      { icon: Package, title: 'Пакет с отходами', text: 'плёнка на основе поливиниловых систем, герметично закрывается' },
      { icon: Waves, title: 'Смыв 6–9 л', text: 'не образует агломератов, блокирующих трубопровод' },
      { icon: Sparkles, title: 'Растворился', text: 'дезинтеграция начинается через 2–5 минут в воде комнатной температуры' },
    ],
    chips: ['плёнка 20–40 мкм', 'объём 0,5–1,2 л', 'швы на водной основе'],
  },
  {
    title: 'Оболочка-совок',
    badge: 'поток · макулатура',
    slide: 40,
    accent: 'text-kraft-deep',
    badgeCls: 'bg-kraft/40 text-kraft-deep',
    iconBg: 'bg-kraft/30 border-kraft',
    line: 'bg-kraft',
    card: 'border border-kraft/60 bg-gradient-to-b from-kraft/25 to-transparent',
    stages: [
      { icon: Box, title: 'Отделили от пакета', text: 'без контакта с содержимым; картон держит форму одной рукой' },
      { icon: Recycle, title: 'Контейнер для бумаги', text: 'краски и клеи водно-дисперсионные, совместимы с переработкой' },
      { icon: PackageCheck, title: 'Новая упаковка', text: 'вторичное сырьё возвращается в оборот вместо полигона' },
    ],
    chips: ['крафт 200–250 г/м²', 'вторичное сырьё', 'отделяется без контакта'],
  },
];

export function Materials() {
  return (
    <section className="pb-22 max-md:pb-15" id="materials">
      <div className="wrap">
        <span className="eyebrow">Материалы</span>
        <RevealTitle>Два материала — два потока переработки</RevealTitle>
        <p className="section-lead">
          Каждая часть набора утилизируется своим путём: плёнка уходит в канализацию, картон — в
          переработку. На полигон не попадает ничего.
        </p>
        <div className="grid gap-7 md:grid-cols-2">
          {STREAMS.map((stream) => (
            <motion.article
              key={stream.title}
              initial={{ opacity: 0, x: stream.slide }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              className={`rounded-3xl p-8 max-md:p-6 ${stream.card}`}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold">{stream.title}</h3>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${stream.badgeCls}`}>
                  {stream.badge}
                </span>
              </div>

              {/* Степпер пути утилизации */}
              <ol className="relative space-y-6">
                <motion.span
                  className={`absolute top-3 bottom-3 left-[22px] w-0.5 origin-top ${stream.line}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 1.1, ease: 'easeOut', delay: 0.3 }}
                  aria-hidden="true"
                />
                {stream.stages.map((stage, i) => (
                  <motion.li
                    key={stage.title}
                    className="relative flex gap-4 pl-0"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ delay: 0.35 + i * 0.25, type: 'spring', stiffness: 160, damping: 18 }}
                  >
                    <span
                      className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 bg-cream ${stream.iconBg}`}
                    >
                      <stage.icon className={`size-5 ${stream.accent}`} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-display text-[15px] font-bold">{stage.title}</div>
                      <p className="mt-0.5 text-sm text-ink-soft">{stage.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>

              {/* Факты-чипы */}
              <div className="mt-7 flex flex-wrap gap-2">
                {stream.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-ink/15 bg-cream px-3.5 py-1.5 text-[13px] font-medium text-ink-soft"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Характеристики ─────────────────────────────────── */

const SPECS = [
  { icon: Droplets, value: '0,5–1,2 л', label: 'полезный объём пакета — достаточно для крупной собаки' },
  { icon: Ruler, value: '≤ 5 мм', label: 'толщина сложенного набора — помещается в карман куртки' },
  { icon: Timer, value: '2–5 мин', label: 'начало растворения плёнки в воде комнатной температуры' },
  { icon: CalendarClock, value: '6 мес.', label: 'срок хранения в исходной упаковке без потери свойств' },
];

export function Specs() {
  return (
    <section className="relative overflow-hidden bg-moss-deep py-22 text-paper max-md:py-15" id="specs">
      <FloatingLeaves
        spots={[
          { top: '10%', left: '92%', size: 26, duration: 10 },
          { top: '70%', left: '3%', size: 22, duration: 12, delay: 1 },
        ]}
      />
      <div className="wrap relative">
        <span className="eyebrow text-leaf">Характеристики</span>
        <RevealTitle>Продуман до миллиметра</RevealTitle>
        <p className="section-lead text-paper/75">
          Ключевые параметры набора. Итоговые значения уточняются по результатам стендовых
          испытаний.
        </p>
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {SPECS.map((spec) => (
            <motion.div key={spec.value} variants={cardCascade}>
              <TiltCard className="h-full rounded-3xl border border-paper/25 bg-paper/5 p-6 transition-colors hover:border-leaf/60">
                <spec.icon className="mb-3 size-6 text-leaf" aria-hidden="true" />
                <div className="mb-2 font-display text-[clamp(22px,3vw,30px)] font-bold text-leaf">
                  {spec.value}
                </div>
                <div className="text-sm text-paper/85">{spec.label}</div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Для кого ───────────────────────────────────────── */

const AUDIENCE = [
  {
    icon: Dog,
    title: 'Владельцам собак',
    text: 'Плоский набор в кармане вместо рулона пакетов и поиска урны. Уборка одним движением, без контакта с содержимым.',
  },
  {
    icon: Fence,
    title: 'Клубам и площадкам',
    text: 'Наборы на стойке у входа — чистая площадка без запаха и переполненных урн с пластиковыми пакетами.',
  },
  {
    icon: Building2,
    title: 'Муниципалитетам',
    text: 'Вендинговые аппараты с наборами в парках и скверах: меньше загрязнений, меньше пластика в городских отходах.',
  },
];

export function Audience() {
  return (
    <section className="py-22 max-md:py-15" id="audience">
      <div className="wrap">
        <span className="eyebrow">Для кого</span>
        <RevealTitle>От кармана хозяина до городского парка</RevealTitle>
        <motion.div
          className="mt-8 grid gap-7 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {AUDIENCE.map((a) => (
            <motion.article
              key={a.title}
              variants={cardCascade}
              whileHover={{ y: -8 }}
              className="group rounded-3xl border border-ink/10 bg-cream p-7 shadow-[0_4px_18px_rgba(59,46,35,0.05)]"
            >
              <motion.div
                className="mb-4 flex size-13 items-center justify-center rounded-2xl bg-leaf/25"
                whileHover={{ rotate: -6, scale: 1.08 }}
              >
                <a.icon className="size-6 text-moss transition-transform group-hover:scale-110" aria-hidden="true" />
              </motion.div>
              <h3 className="mb-2 font-display text-lg font-bold">{a.title}</h3>
              <p className="text-[15px] text-ink-soft">{a.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
