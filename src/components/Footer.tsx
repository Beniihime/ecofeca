import { Leaf, PawPrint } from 'lucide-react';
import { PawTrail } from './PawTrail';

const NAV = [
  { href: '#how', label: 'Как работает' },
  { href: '#kit', label: 'Набор' },
  { href: '#materials', label: 'Материалы' },
  { href: '#specs', label: 'Характеристики' },
  { href: '#testing', label: 'Тестирование' },
];

export function Footer() {
  return (
    <footer className="bg-ink py-14 pb-8 text-sm text-paper/80">
      <div className="wrap mb-8 flex justify-center opacity-60">
        <PawTrail count={9} tilt={0} tone="text-leaf/50" />
      </div>
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <div className="mb-2 font-display text-[19px] font-bold">
            <span className="text-leaf">Эко</span>
            <span className="text-kraft">Фека</span>
          </div>
          <p className="max-w-[280px] text-paper/60">
            Набор для уборки за собаками: собрали одним движением, смыли — и никакого пластика в
            городе.
          </p>
        </div>
        <nav aria-label="Навигация в подвале">
          <div className="mb-3 text-xs font-semibold tracking-[0.12em] text-paper/50 uppercase">
            Разделы
          </div>
          <ul className="space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-paper/75 transition-colors hover:text-leaf">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <div className="mb-3 text-xs font-semibold tracking-[0.12em] text-paper/50 uppercase">
            О проекте
          </div>
          <p className="flex items-start gap-2 text-[13px] text-paper/60">
            <Leaf className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
            Студенческий стартап на стадии опытного образца: 200 наборов, стендовые испытания и
            фокус-группы впереди.
          </p>
          <p className="mt-3 flex items-start gap-2 text-[13px] text-paper/50">
            <PawPrint className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            Новости проекта и объявление о наборе участников — на этой странице.
          </p>
        </div>
      </div>
      {/* Карточка поддержки */}
      <div className="wrap mt-10">
        <div className="flex items-center gap-5 rounded-2xl border border-paper/15 bg-paper/5 p-5 max-sm:flex-col max-sm:items-start">
          <div className="flex shrink-0 items-center gap-5 max-sm:gap-4">
            <img
              src="/fsi.png"
              alt="Фонд содействия инновациям"
              className="h-14 w-auto"
              width={160}
              height={56}
              loading="lazy"
            />
            <span className="h-10 w-px bg-paper/20" aria-hidden="true" />
            <img
              src="/putp.svg"
              alt="Платформа университетского технологического предпринимательства"
              className="h-18 w-auto"
              width={93}
              height={72}
              loading="lazy"
            />
          </div>
          <p className="text-[13px] leading-relaxed text-paper/60">
            Проект создан при поддержке Федерального государственного бюджетного учреждения «Фонд
            содействия развитию малых форм предприятий в научно-технической сфере» в рамках
            программы «Студенческий стартап» федерального проекта «Платформа университетского
            технологического предпринимательства».
          </p>
        </div>
      </div>
      <div className="wrap mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-6 text-[13px] text-paper/45">
        <span>© 2026 ЭкоФека</span>
        <span>Соблюдайте местные правила обращения с отходами</span>
      </div>
    </footer>
  );
}
