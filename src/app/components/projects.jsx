import { useTranslation } from 'react-i18next';
import { projects } from '../../data/projects';
import Section from './section';

const ProjectCard = ({ project, flip = false }) => {
    const { t } = useTranslation();
    const { id, size, image, tech, demo, repo } = project;
    const isLarge = size === 'large';
    const name = t(`projects.items.${id}.title`);

    return (
        <article
            className={`group overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-sky ${
                isLarge ? `grid lg:items-center ${flip ? 'lg:grid-cols-[1fr_1.45fr]' : 'lg:grid-cols-[1.45fr_1fr]'}` : 'flex flex-col'
            }`}
        >
            <div className={`overflow-hidden ${isLarge && flip ? 'lg:order-last' : ''}`}>
                <img
                    src={image}
                    alt={t('projects.imageAlt', { name })}
                    width="1280"
                    height="618"
                    loading="lazy"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-103"
                />
            </div>
            <div className={`flex flex-1 flex-col gap-3 ${isLarge ? 'p-6 lg:p-9' : 'p-6'}`}>
                <h3 className={`leading-tight font-bold ${isLarge ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>{name}</h3>
                <p className="leading-relaxed text-soft">{t(`projects.items.${id}.description`)}</p>
                <p className="text-haze">{tech.join(', ')}</p>
                <div className="mt-auto flex gap-6 pt-1 font-semibold">
                    <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${t('projects.visit')}: ${name}`} className="text-link py-1">
                        {t('projects.visit')}
                    </a>
                    {repo && (
                        <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={`${t('projects.code')}: ${name}`} className="text-link py-1">
                            {t('projects.code')}
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};

const bySize = (size) => projects.filter((project) => project.size === size);

const Projects = () => {
    const { t } = useTranslation();

    return (
        <Section id="projects" title={t('projects.title')} description={t('projects.description')}>
            <div className="mt-10 grid gap-6">
                {bySize('large').map((project, index) => (
                    <ProjectCard key={project.id} project={project} flip={index % 2 === 1} />
                ))}
                <div className="grid gap-6 md:grid-cols-2">
                    {bySize('medium').map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {bySize('small').map((project) => <ProjectCard key={project.id} project={project} />)}
                </div>
            </div>
        </Section>
    );
};

export default Projects;
