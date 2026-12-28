import type { CSSProperties, ReactNode } from 'react';
import { FiCode, FiCpu, FiLayers, FiServer } from 'react-icons/fi';
import { about, services } from '../../constants/data';
import type { Service } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import SystemScene from '../figures/SystemScene';
import Section from '../ui/Section';

const serviceIcons: Record<Service['icon'], ReactNode> = {
  server: <FiServer size={18} />,
  layers: <FiLayers size={18} />,
  cpu: <FiCpu size={18} />,
  code: <FiCode size={18} />,
};

/** One sentence, then the four kinds of work as short rows beside the drawing of a system I build. */
const About = () => {
  const { t, ui } = useLang();

  return (
    <Section id="about" title={ui.section.about}>
      <p
        ref={reveal}
        className="reveal text-[1.75rem] sm:text-[2.5rem] leading-[1.15] font-medium tracking-[-0.03em] text-fg max-w-[22ch] text-balance"
      >
        {t(about.short)}
      </p>

      <div className="mt-16 sm:mt-20 grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 items-start">
        <ul className="divide-y divide-line border-y border-line">
          {services.map((s, i) => (
            <li
              key={s.icon}
              ref={reveal}
              className="reveal group flex items-start gap-4 py-5"
              style={{ '--i': i } as CSSProperties}
              title={t(s.description)}
            >
              <span aria-hidden className="mt-0.5 text-subtle group-hover:text-accent transition-colors">{serviceIcons[s.icon]}</span>
              <div className="min-w-0">
                <h3 className="font-medium text-fg text-lg tracking-tight">{t(s.title)}</h3>
                <p className="mt-1 font-mono text-[0.8125rem] text-subtle">{s.keys.join(' · ')}</p>
              </div>
            </li>
          ))}
        </ul>

        <div ref={reveal} className="reveal rounded-3xl overflow-hidden ring-1 ring-line shadow-2xl shadow-black/20" style={{ '--i': 2 } as CSSProperties}>
          <SystemScene />
        </div>
      </div>
    </Section>
  );
};

export default About;
