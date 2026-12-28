import clsx from 'clsx';
import { personalInfo } from '../../constants/data';

const channels = [
  { label: 'LinkedIn', href: personalInfo.linkedin, icon: 'ci-linkedin' },
  { label: 'GitHub', href: personalInfo.github, icon: null },
  { label: 'Discord', href: personalInfo.discord, icon: 'ci-discord' },
];

/** Icon buttons for the other places to find me; `onField` is the version for the navy card. */
const SocialLinks = ({ onField, className }: { onField?: boolean; className?: string }) => (
  <ul className={clsx('flex items-center gap-2', className)}>
    {channels.map((c) => (
      <li key={c.label}>
        <a
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={c.label}
          title={c.label}
          className={clsx(
            'w-11 h-11 flex items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-200 active:scale-95',
            onField
              ? 'border-transparent bg-white hover:bg-[var(--face)]'
              : 'border-line bg-surface-2 hover:border-accent/50 hover:bg-accent-soft'
          )}
        >
          {c.icon ? (
            <i className={`ci ${c.icon} ci-lg`} aria-hidden />
          ) : (
            <>
              {!onField && <i className="ci ci-github-light ci-lg hidden dark:inline-block" aria-hidden />}
              <i className={clsx('ci ci-github ci-lg', !onField && 'dark:hidden')} aria-hidden />
            </>
          )}
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
