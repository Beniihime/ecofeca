import { Droplets, Leaf, PawPrint, Recycle, ShieldCheck, Timer } from 'lucide-react';

const CLAIMS = [
  { icon: Droplets, text: 'растворяется в воде' },
  { icon: Leaf, text: '0% пластика' },
  { icon: Recycle, text: 'картон — в макулатуру' },
  { icon: Timer, text: '2–5 минут — и пакета нет' },
  { icon: ShieldCheck, text: 'без контакта с содержимым' },
  { icon: PawPrint, text: 'хватит для крупной собаки' },
];

/** Крафт-лента с бегущими фактами о продукте */
export function Marquee() {
  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {CLAIMS.map((claim) => (
        <span
          key={claim.text}
          className="flex items-center gap-2.5 px-5 font-display text-[13px] font-medium whitespace-nowrap text-ink/80 md:px-7 md:text-[15px]"
        >
          <claim.icon className="size-4.5 text-moss" aria-hidden="true" />
          {claim.text}
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-kraft-deep/25 bg-kraft/40 py-3.5">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
