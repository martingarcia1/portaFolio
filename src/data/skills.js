import {
    SiJavascript, SiPython, SiMysql, SiHtml5, SiReact, SiTailwindcss, SiBootstrap,
    SiNodedotjs, SiMongodb, SiGit, SiGithub, SiDotnet, SiExpress, SiSupabase,
} from 'react-icons/si';
import { FaDatabase } from 'react-icons/fa6';

// El nombre de cada grupo está en src/lang, en skills.groups.<id>.
export const skillGroups = [
    {
        id: 'languages',
        items: [
            { name: 'JavaScript', Icon: SiJavascript, color: '#facc15' },
            { name: 'C#', Icon: SiDotnet, color: '#a78bfa' },
            { name: 'Python', Icon: SiPython, color: '#60a5fa' },
            { name: 'SQL', Icon: FaDatabase, color: '#94a3b8' },
        ],
    },
    {
        id: 'frontend',
        items: [
            { name: 'React', Icon: SiReact, color: '#22d3ee' },
            { name: 'Tailwind', Icon: SiTailwindcss, color: '#38bdf8' },
            { name: 'Bootstrap', Icon: SiBootstrap, color: '#a78bfa' },
            { name: 'HTML', Icon: SiHtml5, color: '#fb923c' },
        ],
    },
    {
        id: 'backend',
        items: [
            { name: 'Node.js', Icon: SiNodedotjs, color: '#4ade80' },
            { name: 'Express', Icon: SiExpress, color: '#e2e8f0' },
            { name: '.NET', Icon: SiDotnet, color: '#a78bfa' },
            { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
        ],
    },
    {
        id: 'data',
        items: [
            { name: 'MySQL', Icon: SiMysql, color: '#60a5fa' },
            { name: 'MongoDB', Icon: SiMongodb, color: '#4ade80' },
            { name: 'Git', Icon: SiGit, color: '#fb7a4b' },
            { name: 'GitHub', Icon: SiGithub, color: '#ffffff' },
        ],
    },
];
