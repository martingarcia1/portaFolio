import { useTranslation } from 'react-i18next';
import { jobIds } from '../../data/profile';
import Section from './section';

const Experience = () => {
    const { t } = useTranslation();

    return (
        <Section id="experience" title={t('experience.title')} description={t('experience.description')} className="bg-deep">
            <ol className="relative mt-10 grid gap-11 pl-10 before:absolute before:top-2.5 before:bottom-2.5 before:left-[7px] before:w-[3px] before:rounded-full before:bg-linear-to-b before:from-blue-500 before:to-purple-600">
                {jobIds.map((id) => (
                    <li
                        key={id}
                        className="relative grid gap-x-8 gap-y-1 before:absolute before:top-1.5 before:-left-10 before:size-[17px] before:rounded-full before:border-4 before:border-[#7c8cff] before:bg-deep lg:grid-cols-[13rem_1fr]"
                    >
                        <p className="font-medium text-haze lg:pt-0.5">{t(`experience.jobs.${id}.period`)}</p>
                        <div>
                            <h3 className="text-xl font-bold">{t(`experience.jobs.${id}.title`)}</h3>
                            <p className="mt-2 max-w-[66ch] leading-relaxed text-soft">{t(`experience.jobs.${id}.description`)}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
