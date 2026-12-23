import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();

    return (
        <section id="about" className="py-15 lg:py-21">
            <div className="wrap grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-14">
                <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{t('about.title')}</h2>
                <div className="grid max-w-[62ch] gap-5 text-lg leading-relaxed text-soft lg:text-xl lg:leading-relaxed">
                    <p>{t('about.studies')}</p>
                    <p>{t('about.teaching')}</p>
                </div>
            </div>
        </section>
    );
};

export default About;
