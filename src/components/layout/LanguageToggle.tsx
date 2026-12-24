import { useLang } from '../../i18n/context';
import Segmented from '../ui/Segmented';

/** EN / VI switch. */
const LanguageToggle = () => {
  const { lang, setLang, ui } = useLang();
  return (
    <Segmented
      label={ui.language.label}
      value={lang}
      onChange={setLang}
      options={[
        { value: 'en', label: 'EN', lang: 'en', title: ui.language.switchTo },
        { value: 'vi', label: 'VI', lang: 'vi', title: ui.language.switchTo },
      ]}
      className="h-11 lg:h-10"
      itemClassName="min-w-9 px-2 text-xs"
    />
  );
};

export default LanguageToggle;
