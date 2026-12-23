import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'es', label: 'ES', name: 'Español' },
    { code: 'en', label: 'EN', name: 'English' },
];

const LanguageSwitcher = () => {
    const { t, i18n } = useTranslation();

    return (
        <div role="group" aria-label={t('language')} className="flex gap-1">
            {languages.map(({ code, label, name }) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-label={name}
                    aria-pressed={i18n.resolvedLanguage === code}
                    onClick={() => i18n.changeLanguage(code)}
                    className="cursor-pointer rounded-md px-2.5 py-1.5 text-sm font-semibold text-soft transition-colors hover:text-white aria-pressed:bg-blue-500/25 aria-pressed:text-white"
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
