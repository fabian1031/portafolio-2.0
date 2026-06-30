import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TfResource {
  address: string;
  action: 'created' | 'planned';
  period: string;
  title: string;
  institution: string;
  attrs?: string[];
  isOpen?: boolean;
}

const resources: TfResource[] = [
  {
    address: 'education.politecnico_grancolombiano',
    action: 'created',
    period: 'Jun 2024 — Actual',
    title: 'Ingeniería de Software',
    institution: 'Politécnico Grancolombiano',
    attrs: ['mode = "presencial"', 'status = "en curso"'],
  },
  {
    address: 'bootcamp.generation_colombia',
    action: 'created',
    period: 'Feb 2026 — Jun 2026',
    title: 'Bootcamp Full-Stack Java',
    institution: 'Generation Colombia',
    attrs: ['stack = "Java · Spring · SQL"', 'status = "completado"'],
  },
  {
    address: 'experience.soporte_it',
    action: 'created',
    period: 'Experiencia previa',
    title: 'Soporte IT',
    institution: 'Sector corporativo',
    attrs: ['stack = "Windows Server · IIS · Redes"'],
  },
  {
    address: 'null_resource.junior_developer',
    action: 'planned',
    period: 'Próximo',
    title: 'Desarrollador Junior',
    institution: 'Tu empresa aquí',
    attrs: ['role = "Backend / Fullstack / DevOps"', 'status = "open to work"'],
    isOpen: true,
  },
];

const COMMAND = '$ terraform plan -target=career';

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const commandRef = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  // Typewriter — runs once on scroll enter, guarded against double-fire
  useEffect(() => {
    const el = commandRef.current;
    const trigger = sectionRef.current;
    if (!el || !trigger) return;

    el.textContent = '';
    let fired = false;

    const st = ScrollTrigger.create({
      trigger,
      start: 'top 80%',
      onEnter: () => {
        if (fired) return;
        fired = true;
        const chars = COMMAND.split('');
        let i = 0;
        const interval = setInterval(() => {
          el.textContent += chars[i];
          i++;
          if (i >= chars.length) clearInterval(interval);
        }, 38);
      },
    });

    return () => st.kill();
  }, []);

  useEffect(() => {
    const terminal = terminalRef.current;
    const lines = linesRef.current;
    const cursor = cursorRef.current;
    if (!terminal || !lines || !cursor) return;

    const blocks = lines.querySelectorAll('.tf-block');

    gsap.fromTo(
      terminal,
      { opacity: 0, y: 32, scale: 0.98 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.7, ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: { trigger: terminal, start: 'top 80%', toggleActions: 'play none none none' },
      }
    );

    gsap.fromTo(
      blocks,
      { opacity: 0, x: -12 },
      {
        opacity: 1, x: 0,
        duration: 0.4, ease: 'power1.out',
        stagger: 0.22,
        delay: 1.4,
        clearProps: 'all',
        scrollTrigger: { trigger: terminal, start: 'top 80%', toggleActions: 'play none none none' },
      }
    );

    gsap.to(cursor, { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: 'steps(1)' });
  }, []);

  const added = resources.filter((r) => r.action === 'created').length;
  const pending = resources.filter((r) => r.action === 'planned').length;

  return (
    <section
      id="trayectoria"
      ref={sectionRef}
      className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3">Mi camino</p>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            Trayectoria
          </h2>
        </div>

        <div ref={terminalRef} className="rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
          {/* Title bar */}
          <div className="bg-[#1e1e1e] px-4 py-3 flex items-center gap-2 border-b border-gray-700/50">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="mx-auto text-xs text-gray-500 font-mono">terraform — fabian@career</span>
          </div>

          {/* Body */}
          <div className="bg-[#141414] px-6 py-5 font-mono text-xs leading-relaxed">
            {/* Prompt */}
            <div className="mb-5 flex items-center gap-1.5">
              <span className="text-green-400">fabian@portfolio</span>
              <span className="text-gray-500">~</span>
              <span className="text-gray-500">%</span>
              <span ref={commandRef} className="text-gray-200 ml-1" />
              <span ref={cursorRef} className="inline-block w-1.5 h-3.5 bg-gray-300 ml-0.5 align-middle" />
            </div>

            {/* Output header */}
            <p className="text-gray-500 mb-4">Terraform will perform the following actions:</p>

            {/* Resource blocks */}
            <div ref={linesRef} className="flex flex-col gap-4">
              {resources.map((r) => (
                <div
                  key={r.address}
                  className={`tf-block rounded-lg px-4 py-3 -mx-2 border transition-colors ${
                    r.isOpen
                      ? 'bg-green-500/10 border-green-500/20'
                      : 'bg-white/[0.02] border-gray-700/30'
                  }`}
                >
                  {/* Address line */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={r.isOpen ? 'text-green-400' : 'text-[#e8c99a]'}>
                      {r.action === 'created' ? '+' : '~'}
                    </span>
                    <span className={`font-semibold ${r.isOpen ? 'text-green-300' : 'text-gray-200'}`}>
                      {r.address}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                      r.action === 'created'
                        ? 'text-blue-400 border-blue-500/30 bg-blue-500/10'
                        : 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10'
                    }`}>
                      {r.action}
                    </span>
                    {r.isOpen && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        open to work
                      </span>
                    )}
                  </div>

                  {/* Attrs */}
                  <div className="pl-4 flex flex-col gap-1">
                    <span className="text-gray-500">
                      period{'      '}<span className="text-gray-400">= </span>
                      <span className={r.isOpen ? 'text-green-200' : 'text-[#98c379]'}>"{r.period}"</span>
                    </span>
                    <span className="text-gray-500">
                      title{'       '}<span className="text-gray-400">= </span>
                      <span className={r.isOpen ? 'text-green-200' : 'text-[#98c379]'}>"{r.title}"</span>
                    </span>
                    <span className="text-gray-500">
                      institution <span className="text-gray-400">= </span>
                      <span className={r.isOpen ? 'text-green-200' : 'text-[#98c379]'}>"{r.institution}"</span>
                    </span>
                    {r.attrs?.map((a) => {
                      const [k, v] = a.split(' = ');
                      return (
                        <span key={a} className="text-gray-500">
                          {k.padEnd(12)}<span className="text-gray-400">= </span>
                          <span className={r.isOpen ? 'text-green-200' : 'text-[#98c379]'}>{v}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Plan summary */}
              <div className="mt-2 pt-4 border-t border-gray-700/40">
                <p className="text-gray-400">
                  Plan:{' '}
                  <span className="text-green-400 font-semibold">{added} to add</span>
                  {', '}
                  <span className="text-yellow-400 font-semibold">{pending} pending</span>
                  {'.'}
                </p>
              </div>
            </div>

            {/* Next prompt */}
            <div className="mt-4 flex items-center gap-1.5 opacity-40">
              <span className="text-green-400">fabian@portfolio</span>
              <span className="text-gray-500">~</span>
              <span className="text-gray-500">%</span>
              <span className="inline-block w-1.5 h-3.5 bg-gray-300 ml-1 align-middle" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
