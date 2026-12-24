import { useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { personalInfo } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { copyEmail } from '../../lib/actions';
import { reveal } from '../../lib/motion';
import Section from '../ui/Section';
import SocialLinks from '../ui/SocialLinks';

/** The page ends on a solid navy card: an invitation, the address to copy, and a mail button. */
const Contact = () => {
  const [copied, setCopied] = useState(false);
  const { ui } = useLang();

  const copy = async () => {
    if (!(await copyEmail(ui.contact.copied))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Section id="contact" title={ui.section.contact} field>
      <div ref={reveal} className="reveal grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
        <div className="min-w-0">
          <h3 className="text-2xl sm:text-[1.75rem] font-bold">{ui.contact.title}</h3>
          <p className="mt-2.5 text-on-field-muted leading-relaxed max-w-[46ch]">{ui.contact.subtitle}</p>
          <SocialLinks onField className="mt-6" />
        </div>

        <div className="flex flex-col gap-3 min-w-0 md:w-[19rem]">
          <button
            type="button"
            onClick={copy}
            aria-label={`${ui.contact.copyEmail} ${personalInfo.email}`}
            className="group flex items-center justify-between gap-3 h-14 px-4 rounded-xl border border-on-field-line bg-white/5
                       hover:bg-white/10 transition-colors min-w-0"
          >
            <span className="font-medium truncate">{personalInfo.email}</span>
            <span aria-hidden className="shrink-0 text-on-field-muted group-hover:text-white transition-colors">
              {copied ? <FiCheck /> : <FiCopy />}
            </span>
          </button>
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center justify-center h-14 px-6 rounded-xl bg-white text-field-ink font-semibold
                       hover:bg-[var(--face)] transition-[background-color,transform] duration-200 active:scale-[0.98]"
          >
            {ui.contact.sayHello}
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
