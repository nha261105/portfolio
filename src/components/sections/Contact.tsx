import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { personalInfo } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { copyEmail } from '../../lib/actions';
import { reveal } from '../../lib/motion';
import Section from '../ui/Section';
import SocialLinks from '../ui/SocialLinks';

/** The page ends on an invitation and the address, large enough to be the last thing remembered. */
const Contact = () => {
  const [copied, setCopied] = useState(false);
  const { ui } = useLang();

  const copy = async () => {
    if (!(await copyEmail(ui.contact.copied))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Section id="contact" title={ui.contact.title}>
      <div ref={reveal} className="reveal">
        <button
          type="button"
          onClick={copy}
          aria-label={`${ui.contact.copyEmail} ${personalInfo.email}`}
          className="group inline-flex items-center gap-4 max-w-full text-left"
        >
          <span className="relative min-w-0 truncate text-[clamp(1.6rem,5.2vw,3.75rem)] font-medium tracking-[-0.04em] text-muted group-hover:text-fg transition-colors">
            {personalInfo.email}
            <span aria-hidden className="absolute left-0 -bottom-1 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease)] group-hover:scale-x-100" />
          </span>
          <span aria-hidden className="shrink-0 w-11 h-11 rounded-full border border-line-strong flex items-center justify-center text-muted group-hover:text-fg transition-colors">
            {copied ? <FiCheck /> : <FiCopy />}
          </span>
        </button>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-fg text-bg font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            {ui.contact.sayHello}
            <FiArrowUpRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <SocialLinks />
        </div>
      </div>
    </Section>
  );
};

export default Contact;
