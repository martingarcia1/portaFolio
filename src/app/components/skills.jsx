import { useTranslation } from 'react-i18next';
import { education } from '../../data/profile';
import { skillGroups } from '../../data/skills';
import Certificate from './certificate';

const headingClass = 'text-3xl leading-tight font-bold tracking-tight sm:text-4xl';

const Skills = () => {
    const { t } = useTranslation();

    return (
        <section id="skills" className="bg-deep py-15 lg:py-21">
            <div className="wrap">
                <h2 className={headingClass}>{t('skills.title')}</h2>
                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
                    {skillGroups.map(({ id, items }) => (
                        <div key={id}>
                            <h3 className="mb-3 text-lg font-bold">{t(`skills.groups.${id}`)}</h3>
                            <ul>
                                {items.map((item) => (
                                    <li key={item.name} className="flex items-center gap-3 py-1.5">
                                        <item.Icon aria-hidden="true" className="shrink-0 text-2xl" style={{ color: item.color }} /> {item.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <h2 className={`mt-18 ${headingClass}`}>{t('education.title')}</h2>
                <ul className="mt-6">
                    {education.map(({ id }) => (
                        <li key={id} className="grid gap-x-6 gap-y-0.5 border-t border-line py-4 text-soft md:grid-cols-[1.3fr_1.2fr_7rem]">
                            <strong className="text-ink">{t(`education.items.${id}.title`)}</strong>
                            <span>{t(`education.items.${id}.place`)}</span>
                            <span>{t(`education.items.${id}.period`)}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {education.filter(({ certificate }) => certificate).map(({ id, certificate }) => (
                        <Certificate key={id} image={certificate} title={t(`education.items.${id}.title`)} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
