import javascriptCertificate from '../assets/web/certificate-javascript.webp';
import reactCertificate from '../assets/web/certificate-react.webp';

export const profile = {
    name: 'Sergio Martín García',
    email: 'martingarcia.code@gmail.com',
    phone: '+54 381 348-7804',
    phoneLink: 'tel:+543813487804',
    github: 'https://github.com/martingarcia1',
    linkedin: 'https://www.linkedin.com/in/sergio-martingarcia/',
};

// Los textos están en src/lang, en experience.jobs.<id> y education.items.<id>.
export const jobIds = ['freelance', 'teaching', 'avanzar'];

export const education = [
    { id: 'utn' },
    { id: 'react', certificate: reactCertificate },
    { id: 'javascript', certificate: javascriptCertificate },
    { id: 'csharp' },
];
