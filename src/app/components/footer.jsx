import { profile } from '../../data/profile';

const Footer = () => (
    <footer className="border-t border-line py-7">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 text-soft">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <div className="flex gap-6">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link py-1">GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link py-1">LinkedIn</a>
            </div>
        </div>
    </footer>
);

export default Footer;
