import { Trans, useTranslation } from 'react-i18next';
import { FaFileArrowDown, FaGithub, FaLinkedin } from 'react-icons/fa6';
import photo from '../../assets/web/martin.webp';
import cv from '../../assets/Curriculum Vitae Sergio Garcia.pdf';
import { profile } from '../../data/profile';

const linkClass = 'inline-flex items-center gap-2.5 py-1 font-medium text-ink hover:underline hover:underline-offset-4';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section id="hero" className="hero-glow">
            <div className="wrap grid items-center gap-8 pt-8 pb-14 lg:min-h-[min(calc(100svh-4.25rem),52rem)] lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-12">
                <div className="rise-late aspect-square w-55 rounded-full bg-linear-to-br from-blue-400 to-purple-600 p-1.25 lg:order-last lg:w-full lg:max-w-100 lg:justify-self-center">
                    <img src={photo} alt={t('hero.photoAlt')} width="800" height="800" className="size-full rounded-full object-cover" />
                </div>

                <div className="rise">
                    <p className="mb-2.5 text-xl font-semibold text-sky sm:text-2xl">{t('hero.greeting')}</p>
                    <h1 className="mb-5 text-[clamp(2.6rem,6vw,5rem)] leading-[1.04] font-extrabold tracking-[-0.035em]">
                        <Trans
                            i18nKey="hero.title"
                            components={{ 1: <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent" /> }}
                        />
                    </h1>
                    <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-[#cfd9e8] sm:text-xl">{t('hero.description')}</p>

                    <div className="flex flex-wrap gap-3">
                        <a href="#experience" className="btn btn-primary">{t('hero.hire')}</a>
                        <a href="#services" className="btn btn-outline">{t('hero.client')}</a>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                        <a href={cv} download="CV-Sergio-Martin-Garcia.pdf" className={linkClass}>
                            <FaFileArrowDown aria-hidden="true" className="text-xl" /> {t('hero.cv')}
                        </a>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            <FaGithub aria-hidden="true" className="text-xl" /> GitHub
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            <FaLinkedin aria-hidden="true" className="text-xl" /> LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
