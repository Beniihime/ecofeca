import { motion } from 'framer-motion';
import { Check, FlaskConical, Megaphone, PackageOpen, Users } from 'lucide-react';
import { fadeUp, stagger, viewportOnce } from './anim';

const FACTS = [
  'Вы получаете наборы бесплатно и пользуетесь ими на обычных прогулках',
  'Делитесь впечатлениями: удобство, ощущение безопасности, понятность инструкции',
  'Ваши ответы напрямую влияют на конструкцию серийной версии',
  'Растворимость и прочность параллельно проверяются на стендовых испытаниях',
];

const STATUS = [
  {
    icon: PackageOpen,
    title: 'Изготовление опытной партии',
    text: '200 наборов собираются вручную',
    state: 'now' as const,
  },
  {
    icon: FlaskConical,
    title: 'Стендовые испытания',
    text: 'растворимость, прочность швов, смыв',
    state: 'next' as const,
  },
  {
    icon: Users,
    title: 'Фокус-группы',
    text: 'тестирование с владельцами собак — набор участников откроется здесь',
    state: 'next' as const,
  },
];

export function Testing() {
  return (
    <section className="bg-parchment py-22 max-md:py-15" id="testing">
      <div className="wrap grid items-start gap-12 md:grid-cols-2">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-block rounded-full bg-moss/10 px-3.5 py-1.5 text-[13px] font-semibold text-moss-deep"
          >
            Опытная партия · фокус-группы
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Помогите нам сделать набор лучше
          </motion.h2>
          <motion.p variants={fadeUp} className="section-lead mb-0">
            ЭкоФека — проект на стадии опытного образца. Мы изготавливаем первую партию из 200
            наборов и приглашаем владельцев собак на бесплатное тестирование.
          </motion.p>
          <motion.ul variants={fadeUp} className="mt-6 space-y-3.5">
            {FACTS.map((fact) => (
              <li key={fact} className="flex gap-3 text-[15px] text-ink-soft">
                <Check className="mt-0.5 size-5 shrink-0 text-moss" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Статус проекта — временно вместо формы заявки */}
        <motion.div
          className="rounded-3xl border border-ink/10 bg-cream p-8 shadow-[0_14px_40px_rgba(59,46,35,0.08)]"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          <h3 className="mb-1.5 font-display text-xl font-bold">Где мы сейчас</h3>
          <p className="mb-7 text-sm text-ink-soft">
            Запись в фокус-группы откроется после стендовых испытаний.
          </p>
          <ol className="relative space-y-7">
            <span
              className="absolute top-3 bottom-3 left-[21px] w-0.5 bg-ink/10"
              aria-hidden="true"
            />
            {STATUS.map((stage) => (
              <li key={stage.title} className="relative flex gap-4">
                <span
                  className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 ${
                    stage.state === 'now'
                      ? 'border-moss bg-moss/10'
                      : 'border-ink/15 bg-cream'
                  }`}
                >
                  <stage.icon
                    className={`size-5 ${stage.state === 'now' ? 'text-moss' : 'text-ink/40'}`}
                    aria-hidden="true"
                  />
                  {stage.state === 'now' && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-moss"
                      animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-display text-[15px] font-bold">
                    {stage.title}
                    {stage.state === 'now' && (
                      <span className="rounded-full bg-moss px-2 py-0.5 text-[11px] font-semibold tracking-wide text-cream uppercase">
                        сейчас
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-ink-soft">{stage.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-start gap-3 rounded-xl bg-moss/10 p-4 text-sm text-moss-deep">
            <Megaphone className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
            Объявление о наборе участников появится на этой странице после стендовых испытаний.
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Форма заявки: временно отключена, вернуть при подключении бэкенда ───

import { FormEvent, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

const [submitted, setSubmitted] = useState(false);

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  // Бэкенда пока нет: заявки собираются после подключения формы к CRM/таблице.
  setSubmitted(true);
}

<AnimatePresence mode="wait" initial={false}>
  {submitted ? (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex gap-3 rounded-xl border-[1.5px] border-moss bg-moss/10 p-4.5 text-[15px] text-moss-deep"
      role="status"
    >
      <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      Заявка принята! Мы напишем вам, когда стартует набор фокус-группы. Спасибо, что
      помогаете делать города чище.
    </motion.div>
  ) : (
    <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
      <h3 className="mb-1.5 font-display text-xl font-bold">Заявка на участие</h3>
      <p className="mb-6 text-sm text-ink-soft">
        Оставьте контакты — пригласим, как только партия будет готова.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="mb-4.5">
          <label className="field-label" htmlFor="name">Имя</label>
          <input className="field-input" id="name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="mb-4.5">
          <label className="field-label" htmlFor="email">Эл. почта</label>
          <input className="field-input" id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="mb-4.5">
          <label className="field-label" htmlFor="dog">Размер собаки</label>
          <select className="field-input" id="dog" name="dog" defaultValue="medium">
            <option value="small">Маленькая (до 10 кг)</option>
            <option value="medium">Средняя (10–25 кг)</option>
            <option value="large">Крупная (от 25 кг)</option>
          </select>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} className="btn-primary mt-1.5 w-full" type="submit">
          <Send className="size-4" aria-hidden="true" />
          Хочу тестировать
        </motion.button>
      </form>
    </motion.div>
  )}
</AnimatePresence>

──────────────────────────────────────────────────────────────────────── */
