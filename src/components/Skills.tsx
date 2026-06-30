import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillGroups } from '../data/skills';
import type { SkillItem } from '../models';

gsap.registerPlugin(ScrollTrigger);

function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function SkillCard({ item }: { item: SkillItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const icon = iconRef.current;
    if (!card || !icon) return;

    const onEnter = () => {
      gsap.to(icon, { y: -6, scale: 1.18, duration: 0.3, ease: 'back.out(2)' });
      gsap.to(card, { y: -3, duration: 0.25, ease: 'power2.out' });
    };
    const onLeave = () => {
      gsap.to(icon, { y: 0, scale: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)' });
      gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
    };

    card.addEventListener('mouseenter', onEnter);
    card.addEventListener('mouseleave', onLeave);
    return () => {
      card.removeEventListener('mouseenter', onEnter);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="flex flex-col items-center gap-3 p-4 rounded-2xl cursor-default"
    >
      <div ref={iconRef} className="w-12 h-12 flex items-center justify-center will-change-transform">
        {item.img ? (
          <img src={item.img} alt={item.alt} className="w-full h-full object-contain" />
        ) : (
          <span className="text-gray-600 dark:text-gray-400">
            <GithubIcon />
          </span>
        )}
      </div>
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {item.label}
      </span>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const header = section.querySelector('.skills-header');
    const cards = section.querySelectorAll('.skill-group');
    const skillCards = section.querySelectorAll('.skill-item');

    // Header entra desde arriba
    gsap.fromTo(
      header,
      { opacity: 0, y: -20 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      }
    );

    // Grupos entran con escalonado y leve rotación (perspectiva)
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40, rotateX: 8, transformOrigin: 'top center' },
      {
        opacity: 1, y: 0, rotateX: 0,
        duration: 0.6, ease: 'power3.out', stagger: 0.12, clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
      }
    );

    // Íconos individuales: pop-in con bounce
    gsap.fromTo(
      skillCards,
      { opacity: 0, scale: 0.6 },
      {
        opacity: 1, scale: 1,
        duration: 0.4, ease: 'back.out(1.8)', stagger: 0.05, delay: 0.3, clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="habilidades" className="py-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="skills-header mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3">Stack técnico</p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Habilidades
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="skill-group p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            >
              <h3 className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-6">
                {group.label}
              </h3>
              <div className="grid grid-cols-4 gap-1">
                {group.items.map((item) => (
                  <div key={item.label} className="skill-item">
                    <SkillCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
