import { useEffect } from 'react';
import { gsap } from 'gsap';

function ArrowDownIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function Hero() {
  useEffect(() => {
    gsap.from('.hero-label', { opacity: 0, y: -16, duration: 0.6, delay: 0.1, clearProps: 'all' });
    gsap.from('.hero-title', { opacity: 0, y: 30, duration: 0.8, delay: 0.25, clearProps: 'all' });
    gsap.from('.hero-bio', { opacity: 0, y: 20, duration: 0.7, delay: 0.5, clearProps: 'all' });
    gsap.from('.hero-actions', { opacity: 0, y: 16, duration: 0.6, delay: 0.7, clearProps: 'all' });
    gsap.from('.hero-socials', { opacity: 0, duration: 0.6, delay: 0.9, clearProps: 'all' });
    gsap.from('.hero-cards', { opacity: 0, x: 30, duration: 0.8, delay: 0.4, clearProps: 'all' });
  }, []);

  return (
    <section id="inicio" className="pt-16 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-16 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-center">

          {/* Left */}
          <div>
            <div className="hero-label inline-flex items-center gap-2 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium tracking-widest uppercase text-gray-500 dark:text-gray-400">
                Estudiante de Ingeniería de Software
              </span>
            </div>

            <h1 className="hero-title text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6 text-gray-900 dark:text-white">
              Fabian<br />
              <span className="text-accent">Beltran</span>
            </h1>

            <p className="hero-bio text-lg text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed mb-10">
              Construyo el lado que el usuario no ve — pero que hace que todo funcione.
              Java, Python y PostgreSQL en el backend.{' '}
              <span className="text-gray-700 dark:text-gray-300">Clean Code, Git y ganas de seguir aprendiendo.</span>
            </p>

            <div className="hero-actions flex flex-wrap gap-3 mb-10">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold hover:bg-gray-700 dark:hover:bg-gray-100 transition-colors duration-200"
              >
                Ver Proyectos <ArrowDownIcon />
              </a>
              <a
                href="/assets/icons/cv-fabian-beltran.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold hover:border-gray-400 dark:hover:border-gray-500 transition-colors duration-200"
              >
                Descargar CV <DownloadIcon />
              </a>
            </div>

            <div className="hero-socials flex gap-6">
              <a
                href="https://github.com/fabian1031"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/fabian-andres-beltran-vargas-desarrollador-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right — status cards */}
          <div className="hero-cards hidden lg:flex flex-col gap-3 min-w-52">
            <div className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-wider">Disponibilidad</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Abierto a proyectos</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-wider">Formación</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Politécnico Grancolombiano</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-wider">Ubicación</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Bogotá, Colombia</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
