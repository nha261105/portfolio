import type { CSSProperties, ReactNode } from 'react';
import { FiCode, FiCpu, FiLayers, FiServer } from 'react-icons/fi';
import { about, services } from '../../constants/data';
import type { Service } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import SystemScene from '../figures/SystemScene';
import Section from '../ui/Section';

const serviceIcons: Record<Service['icon'], ReactNode> = {
  server: <FiServer size={22} />,
  layers: <FiLayers size={22} />,
  cpu: <FiCpu size={22} />,
  code: <FiCode size={22} />,
};

const About = () => {
  const { t, ui } = useLang();

  return (
    <Section id="about" title={ui.section.about} banner={<SystemScene />}>
      <p
        ref={reveal}
        className="reveal font-display text-[1.3125rem] sm:text-[1.625rem] leading-[1.35] font-semibold tracking-tight text-fg max-w-[36em] text-pretty"
      >
        {t(about.intro)}
      </p>
      <p ref={reveal} className="reveal mt-5 text-muted text-[1.0625rem] leading-[1.75] max-w-[64ch]" style={{ '--i': 1 } as CSSProperties}>
        {t(about.bio)}
      </p>

      <h3 ref={reveal} className="reveal mt-12 mb-7 text-lg sm:text-xl font-semibold text-fg">{ui.about.whatIDo}</h3>
      <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-9">
        {services.map((s, i) => (
          <li key={s.icon} ref={reveal} className="reveal flex gap-4" style={{ '--i': i % 2 } as CSSProperties}>
            <span aria-hidden className="text-accent shrink-0 mt-0.5">{serviceIcons[s.icon]}</span>
            <div>
              <h4 className="font-semibold text-fg mb-1.5">{t(s.title)}</h4>
              <p className="text-[0.9375rem] text-muted leading-relaxed">{t(s.description)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default About;
