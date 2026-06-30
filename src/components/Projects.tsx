import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import type { FilterKey, Project } from '../models';

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Todos' },
  { key: 'fullstack', label: 'Fullstack' },
  { key: 'backend', label: 'Backend' },
  { key: 'frontend', label: 'Frontend' },
];

function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const onMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      wrapper.style.background = `radial-gradient(circle at ${x}% ${y}%, #A07850 0%, transparent 65%)`;
    };

    const onEnter = () => {
      gsap.to(wrapper, { '--glow-opacity': 1, duration: 0.2 });
    };

    const onLeave = () => {
      gsap.to(wrapper, { duration: 0.4, ease: 'power2.out', onComplete: () => {
        wrapper.style.background = '';
      }});
    };

    wrapper.addEventListener('mousemove', onMove);
    wrapper.addEventListener('mouseenter', onEnter);
    wrapper.addEventListener('mouseleave', onLeave);
    return () => {
      wrapper.removeEventListener('mousemove', onMove);
      wrapper.removeEventListener('mouseenter', onEnter);
      wrapper.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="p-px rounded-3xl transition-all duration-200">
    <article className="rounded-3xl overflow-hidden bg-gray-50 dark:bg-gray-900">
      <div className="aspect-video overflow-hidden bg-gray-50 dark:bg-gray-800">
        <img
          src={project.image}
          alt={project.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">#{project.id}</span>
            <h3 className="font-bold text-gray-900 dark:text-white mt-0.5">{project.title}</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 justify-end">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-5">{project.desc}</p>
        <div className="flex flex-wrap gap-2">
          {project.links.map((link) =>
            link.type === 'demo' ? (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold hover:bg-gray-700 dark:hover:bg-gray-100 transition-colors duration-200"
              >
                {link.label} ↗
              </a>
            ) : (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium hover:border-gray-400 dark:hover:border-gray-500 transition-colors duration-200"
              >
                <GithubIcon /> {link.label}
              </a>
            )
          )}
        </div>
      </div>
    </article>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<FilterKey>('all');
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  // Entrada inicial con scroll
  useEffect(() => {
    const section = document.getElementById('proyectos');
    if (!section) return;

    gsap.fromTo(
      '#proyectos .proj-header',
      { opacity: 0, y: -20 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      }
    );

    gsap.fromTo(
      '#proyectos .proj-card',
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.5, ease: 'back.out(1.4)', stagger: 0.1, clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
      }
    );
  }, []);

  // Transición al cambiar filtro
  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    const cards = gridRef.current?.querySelectorAll('.proj-card');
    if (!cards?.length) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 28, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: 'back.out(1.6)', stagger: 0.07, clearProps: 'all' }
    );
  }, [active]);

  const visible = projects.filter((p) => active === 'all' || p.category === active);

  return (
    <section id="proyectos" className="py-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="proj-header mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3">Galería de trabajo</p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Proyectos
          </h2>
        </div>

        <div className="proj-header flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                active === f.key
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                  : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-500'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project) => (
            <div key={project.id} className="proj-card">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
