import chavan from '../assets/web/chavan.webp';
import chocolatuc from '../assets/web/chocolatuc.webp';
import barberia from '../assets/web/barberia.webp';
import meras from '../assets/web/meras.webp';
import avanzar from '../assets/web/avanzar.webp';
import mgStore from '../assets/web/mg-store.webp';
import cotizaya from '../assets/web/cotizaya.webp';

// El título y la descripción de cada proyecto están en src/lang, en projects.items.<id>.
// size: "large" ocupa todo el ancho, "medium" va de a dos y "small" de a tres.
export const projects = [
    {
        id: 'chavan',
        size: 'large',
        image: chavan,
        tech: ['React', 'Tailwind', 'Supabase'],
        demo: 'https://www.joyeriasmarcelochavan.com/',
    },
    {
        id: 'chocolatuc',
        size: 'large',
        image: chocolatuc,
        tech: ['React', 'Tailwind'],
        demo: 'https://chocolatuc.com.ar/',
    },
    {
        id: 'barberia',
        size: 'medium',
        image: barberia,
        tech: ['React', 'Node.js', 'Express', 'MySQL'],
        demo: 'https://barberia-lm-8o5c.vercel.app',
        repo: 'https://github.com/martingarcia1/BarberiaLM',
    },
    {
        id: 'meras',
        size: 'medium',
        image: meras,
        tech: ['React', 'NestJS', 'MySQL', 'Tailwind'],
        demo: 'https://meras-front.vercel.app/',
        repo: 'https://github.com/martingarcia1/meras',
    },
    {
        id: 'avanzar',
        size: 'small',
        image: avanzar,
        tech: ['React', 'Tailwind'],
        demo: 'https://avanzar-web.vercel.app',
        repo: 'https://github.com/martingarcia1/avanzar-web',
    },
    {
        id: 'mgStore',
        size: 'small',
        image: mgStore,
        tech: ['JavaScript', 'Node.js', 'Express'],
        demo: 'https://e-commerce-vanilla-js-mu.vercel.app',
        repo: 'https://github.com/martingarcia1/E-commerce-vanilla.js',
    },
    {
        id: 'cotizaya',
        size: 'small',
        image: cotizaya,
        tech: ['JavaScript', 'HTML', 'CSS'],
        demo: 'https://simulador-gamma-murex.vercel.app',
        repo: 'https://github.com/martingarcia1/Simulador',
    },
];
