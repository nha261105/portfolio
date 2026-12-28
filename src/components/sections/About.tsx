import type { CSSProperties, ReactNode } from 'react';
import { FiCode, FiCpu, FiLayers, FiServer } from 'react-icons/fi';
import { about, services } from '../../constants/data';
import type { Service } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import Section from '../ui/Section';

const serviceIcons: Record<Service['icon'], ReactNode> = {
  server: <FiServer size={22} />,
  layers: <FiLayers size={22} />,
  cpu: <FiCpu size={22} />,
  code: <FiCode size={22} />,
};

/** Who I am in one statement, then the four kinds of work I do, as tiles that catch the light. */
const About = () => {
  const { t, ui } = useLang();

  return (
    <Section id="about" title={ui.section.about}>
      <p
        ref={reveal}
        className="reveal font-display text-[1.5rem] sm:text-[2rem] leading-[1.3] font-semibold tracking-tight text-fg max-w-[30em] text-pretty"
      >
        {t(about.bio)}
      </p>

      <h3 ref={reveal} className="reveal mt-16 mb-6 text-sm font-medium text-subtle">{ui.about.whatIDo}</h3>
      <ul className="grid sm:grid-cols-2 gap-4">
        {services.map((s, i) => (
          <li
            key={s.icon}
            ref={reveal}
            className="reveal spot relative flex gap-4 rounded-2xl border border-line bg-surface/60 p-6 sm:p-7"
            style={{ '--i': i } as CSSProperties}
          >
            <span aria-hidden className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
              {serviceIcons[s.icon]}
            </span>
            <div>
              <h4 className="font-semibold text-fg text-[1.0625rem] mb-1.5">{t(s.title)}</h4>
              <p className="text-[0.9375rem] text-muted leading-relaxed">{t(s.description)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default About;
