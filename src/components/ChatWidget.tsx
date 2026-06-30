import { useState } from 'react';
import ContactOffcanvas from './ContactOffcanvas';

function MessageIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 flex items-center justify-center shadow-lg hover:bg-gray-700 dark:hover:bg-gray-100 transition-all duration-200"
        aria-label="Contacto"
      >
        {open ? <CloseIcon /> : <MessageIcon />}
      </button>

      {/* Popup */}
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-72 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 shadow-xl overflow-hidden transition-colors duration-300">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <p className="font-semibold text-gray-900 dark:text-white text-sm">¡Hablemos! 👋</p>
          </div>
          <div className="p-3 flex flex-col gap-1">
            <a href="mailto:fabian.beltranv@outlook.com"
              className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-200 group">
              <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm">✉️</span>
              <div>
                <p className="text-xs font-semibold text-gray-900 dark:text-white">E-mail</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">fabian.beltranv@outlook.com</p>
              </div>
            </a>
            <a href="https://wa.me/573107038637" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-200">
              <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm">💬</span>
              <div>
                <p className="text-xs font-semibold text-gray-900 dark:text-white">WhatsApp</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">+57 310-703-8637</p>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/fabian-andres-beltran-vargas-desarrollador-dev" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-200">
              <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm">🔗</span>
              <div>
                <p className="text-xs font-semibold text-gray-900 dark:text-white">LinkedIn</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">fabian-andres-beltran</p>
              </div>
            </a>
            <button
              onClick={() => { setOffcanvasOpen(true); setOpen(false); }}
              className="mt-1 w-full py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold hover:bg-gray-700 dark:hover:bg-gray-100 transition-colors duration-200"
            >
              Enviarme un mensaje →
            </button>
          </div>
        </div>
      )}

      <ContactOffcanvas isOpen={offcanvasOpen} onClose={() => setOffcanvasOpen(false)} />
    </>
  );
}
