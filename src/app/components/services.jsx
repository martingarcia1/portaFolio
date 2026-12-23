import { useTranslation } from 'react-i18next';
import Section from './section';

const serviceIds = ['stock', 'bookings', 'stores'];

const Services = () => {
    const { t } = useTranslation();

    return (
        <Section id="services" title={t('services.title')} className="bg-linear-110 from-[#1d4fa8] to-[#6d28d9]">
            <p className="mt-3 max-w-[60ch] text-lg text-[#e6ebff]">{t('services.description')}</p>
            <ul className="my-10 grid gap-8 md:grid-cols-3">
                {serviceIds.map((id) => (
                    <li key={id}>
                        <h3 className="text-xl font-bold">{t(`services.items.${id}.title`)}</h3>
                        <p className="mt-1.5 leading-relaxed text-[#e6ebff]">{t(`services.items.${id}.description`)}</p>
                    </li>
                ))}
            </ul>
            <a href="#contact" className="btn bg-white text-[#2a2f7d]">{t('services.button')}</a>
        </Section>
    );
};

export default Services;
