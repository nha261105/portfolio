import clsx from 'clsx';
import { usePill } from '../../hooks/usePill';

interface Props<T extends string> {
  label: string;
  options: { value: T; label: string; title?: string; lang?: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  itemClassName?: string;
}

/** Row of mutually exclusive buttons with a highlight that slides to the chosen one. */
const Segmented = <T extends string>({ label, options, value, onChange, className, itemClassName }: Props<T>) => {
  const ref = usePill<HTMLDivElement>(value);
  return (
    <div role="group" aria-label={label} className={clsx('p-0.5 rounded-xl border border-line bg-surface shrink-0', className)}>
      <div ref={ref} className="relative flex h-full">
        <span aria-hidden className="pill rounded-[9px] bg-accent-soft" />
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              data-pill={option.value}
              aria-pressed={active}
              lang={option.lang}
              title={active ? undefined : option.title}
              onClick={() => onChange(option.value)}
              className={clsx(
                'relative h-full rounded-[9px] font-semibold transition-colors',
                active ? 'text-accent' : 'text-subtle hover:text-fg',
                itemClassName
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Segmented;
