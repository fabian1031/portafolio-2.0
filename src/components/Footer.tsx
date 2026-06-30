export default function Footer() {
  return (
    <footer className="py-16 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <p className="font-bold text-gray-900 dark:text-white text-lg mb-2">
              Fabian <span className="text-accent">Beltran</span>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Desarrollador Backend Junior · Java & Spring Boot. Buscando mi primer desafío profesional.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-4">Navegación</p>
            <ul className="flex flex-col gap-2">
              {['inicio', 'habilidades', 'proyectos', 'trayectoria'].map((s) => (
                <li key={s}>
                  <a
                    href={`#${s}`}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white capitalize transition-colors duration-200"
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-4">Contacto</p>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="https://github.com/fabian1031" target="_blank" rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/fabian-andres-beltran-vargas-desarrollador-dev" target="_blank" rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="mailto:fabian.beltranv@outlook.com"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200">
                  fabian.beltranv@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="text-xs text-gray-400 dark:text-gray-500">© 2026 Fabian Beltran</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">Hecho con código y café ☕</span>
        </div>
      </div>
    </footer>
  );
}
