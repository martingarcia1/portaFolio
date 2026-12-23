import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { profile } from '../../data/profile';
import LanguageSwitcher from './LanguageSwitcher';

const sections = ['projects', 'experience', 'services', 'about', 'contact'];

const Header = () => {
    const { t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) return;
        const closeOnEscape = (event) => event.key === 'Escape' && setIsMenuOpen(false);
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [isMenuOpen]);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-night/95">
            <div className="wrap flex h-17 items-center justify-between gap-4">
                <a href="#hero" className="text-lg font-bold whitespace-nowrap">{profile.name}</a>

                <div className="flex items-center gap-2 lg:gap-6">
                    <nav aria-label={t('nav.label')} className="hidden gap-6 lg:flex">
                        {sections.map((id) => (
                            <a key={id} href={`#${id}`} className="font-medium text-soft transition-colors hover:text-white">
                                {t(`nav.${id}`)}
                            </a>
                        ))}
                    </nav>
                    <LanguageSwitcher />
                    <button
                        type="button"
                        aria-label={t(isMenuOpen ? 'nav.close' : 'nav.open')}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="-mr-2 cursor-pointer p-2.5 text-xl lg:hidden"
                    >
                        {isMenuOpen ? <FaXmark /> : <FaBars />}
                    </button>
                </div>
            </div>

            <nav
                id="mobile-menu"
                aria-label={t('nav.label')}
                hidden={!isMenuOpen}
                className="wrap absolute inset-x-0 top-full border-b border-line bg-night pb-4 lg:hidden"
            >
                {sections.map((id) => (
                    <a key={id} href={`#${id}`} onClick={() => setIsMenuOpen(false)} className="block py-3 text-lg font-medium">
                        {t(`nav.${id}`)}
                    </a>
                ))}
            </nav>
        </header>
    );
};

export default Header;
