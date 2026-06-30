import { useState, useRef, type FormEvent } from 'react';
import { sendContactForm } from '../services/contactService';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactOffcanvas({ isOpen, onClose }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('sending');
    try {
      await sendContactForm(new FormData(formRef.current));
      formRef.current.reset();
      setStatus('success');
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-gray-50 dark:bg-gray-950 shadow-2xl flex flex-col transition-colors duration-300">
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-bold text-gray-900 dark:text-white">Envíame un mensaje</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {status !== 'success' ? (
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
              <p className="text-sm text-gray-400 dark:text-gray-500">Te respondo en menos de 24 horas.</p>

              {(['nombre', 'email', 'asunto'] as const).map((field) => (
                <div key={field} className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {field === 'nombre' ? 'Nombre' : field === 'email' ? 'Email' : 'Asunto'}
                  </label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    required
                    placeholder={
                      field === 'nombre' ? 'Tu nombre'
                      : field === 'email' ? 'tu@email.com'
                      : 'Vacante / Proyecto / Consulta'
                    }
                    className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 text-sm outline-none focus:border-gray-400 dark:focus:border-gray-600 transition-colors"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Mensaje</label>
                <textarea
                  name="mensaje"
                  required
                  rows={5}
                  placeholder="Cuéntame sobre tu proyecto o vacante..."
                  className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 text-sm outline-none focus:border-gray-400 dark:focus:border-gray-600 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 w-full py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold hover:bg-gray-700 dark:hover:bg-gray-100 disabled:opacity-50 transition-colors duration-200"
              >
                {status === 'sending' ? 'Enviando...' : status === 'error' ? 'Error — intenta de nuevo' : 'Enviar mensaje'}
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-16 gap-4">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-500 text-2xl">
                ✓
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">¡Mensaje enviado!</h3>
              <p className="text-sm text-gray-400 dark:text-gray-500">Te respondo en menos de 24 horas.</p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                ← Enviar otro mensaje
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
