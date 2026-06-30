import type { Project } from '../models';
import ecommerce from '../assets/img-project/e-commerce.png';
import turnos from '../assets/img-project/sistema-de-turnos.png';
import agencia from '../assets/img-project/image.png';

export const projects: Project[] = [
  {
    id: '001',
    title: 'Coroto',
    category: 'fullstack',
    image: ecommerce,
    alt: 'Coroto e-commerce',
    tags: ['Java', 'Spring Boot', 'JavaScript'],
    desc: 'E-commerce fullstack — REST API con Spring Boot, frontend con Vanilla JS. Desplegado en producción.',
    links: [
      { label: 'Front', icon: 'github', url: 'https://github.com/fabian1031/generation-proyecto-final-ecommerce-grupo9.git', type: 'gh' },
      { label: 'Back', icon: 'github', url: 'https://github.com/fabian1031/coroto-backend.git', type: 'gh' },
      { label: 'Demo', icon: 'arrow-up-right', url: 'https://coroto.online/', type: 'demo' },
    ],
  },
  {
    id: '002',
    title: 'Sistema de Turnos',
    category: 'backend',
    image: turnos,
    alt: 'Sistema de Turnos',
    tags: ['Java', 'POO'],
    desc: 'Gestión de biblioteca en Java puro — herencia, polimorfismo, encapsulamiento y abstracción.',
    links: [
      { label: 'Ver código', icon: 'github', url: 'https://github.com/fabian1031/Sistema-de-Gestion-de-Turnos-.git', type: 'gh' },
    ],
  },
  {
    id: '003',
    title: 'Agencia de Viajes',
    category: 'frontend',
    image: agencia,
    alt: 'Agencia de viajes',
    tags: ['JavaScript', 'Bootstrap'],
    desc: 'Página de viajes con modal de descripción, carrito de destinos y suma de precios en tiempo real.',
    links: [
      { label: 'Ver código', icon: 'github', url: 'https://github.com/fabian1031/tienda-online-interactiva.git', type: 'gh' },
      { label: 'Demo', icon: 'arrow-up-right', url: 'https://tienda-online-interactiva.vercel.app/#', type: 'demo' },
    ],
  },
];
