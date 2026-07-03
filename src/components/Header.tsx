import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ChevronRight,
  FlaskConical,
  Footprints,
  Menu,
  Package,
  PawPrint,
  Recycle,
  Ruler,
  X,
} from 'lucide-react';

const NAV = [
  { href: '#how', label: 'Как работает', icon: Footprints },
  { href: '#kit', label: 'Набор', icon: Package },
  { href: '#materials', label: 'Материалы', icon: Recycle },
  { href: '#specs', label: 'Характеристики', icon: Ruler },
  { href: '#testing', label: 'Тестирование', icon: FlaskConical },
];

const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const menuItem = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 22 } },
};

export function Header() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  /* Мобильный переход к якорю: сначала закрываем панель, потом скроллим сами —
     нативный скролл срывается, когда панель анимирует закрытие */
  const goTo = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    history.replaceState(null, '', href);
    const el = document.querySelector(href);
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      el?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }, 300);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-moss"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <div className="wrap relative z-10 flex items-center justify-between gap-4 bg-paper/0 py-3.5">
        <a className="flex items-center gap-2.5 no-underline" href="#top" aria-label="ЭкоФека — на главную">
          <img src="/logo.jpg" alt="" width={44} height={44} className="size-11 rounded-xl object-cover max-sm:size-9" />
          <span className="font-display text-[19px] font-bold max-sm:text-[17px]">
            <span className="text-moss">Эко</span>
            <span className="text-kraft-deep">Фека</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link text-[15px] font-medium text-ink-soft">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <a className="btn-primary px-5 py-2.5 text-sm max-sm:hidden" href="#testing">
            <PawPrint className="size-4" aria-hidden="true" />
            Статус проекта
          </a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            className="flex size-10 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink shadow-sm md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Мобильное меню */}
      <AnimatePresence>
        {open && (
          <>
            {/* Затемнение страницы */}
            <motion.button
              type="button"
              className="fixed inset-0 top-full z-0 h-screen w-full cursor-default bg-ink/25 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              tabIndex={-1}
            />
            <motion.nav
              className="absolute inset-x-0 top-full z-10 overflow-hidden rounded-b-3xl border-b border-ink/10 bg-paper shadow-[0_24px_50px_rgba(59,46,35,0.18)] md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Мобильная навигация"
            >
              <motion.ul className="space-y-1 px-4 pt-4" variants={menuList} initial="hidden" animate="show">
                {NAV.map((item) => (
                  <motion.li key={item.href} variants={menuItem}>
                    <a
                      href={item.href}
                      onClick={goTo(item.href)}
                      className="group flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors hover:bg-moss/10 active:bg-moss/15"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-leaf/20 text-moss transition-colors group-hover:bg-moss group-hover:text-cream">
                        <item.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="flex-1 font-medium text-ink">{item.label}</span>
                      <ChevronRight
                        className="size-4.5 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-moss"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                className="mx-4 mt-3 border-t border-ink/10 pt-4 pb-5"
                variants={menuItem}
                initial="hidden"
                animate="show"
                transition={{ delay: 0.35 }}
              >
                <a className="btn-primary btn-shine w-full text-sm" href="#testing" onClick={goTo('#testing')}>
                  <PawPrint className="size-4" aria-hidden="true" />
                  Статус проекта
                </a>
                <p className="mt-3 text-center text-[12px] text-ink-soft/70">
                  Опытная партия · 200 наборов · без пластика
                </p>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
