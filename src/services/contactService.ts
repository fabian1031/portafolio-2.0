const FORMSPREE_URL = 'https://formspree.io/f/meenwjbe';

export async function sendContactForm(formData: FormData): Promise<void> {
  const response = await fetch(FORMSPREE_URL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  if (!response.ok) throw new Error('Error al enviar el formulario');
}
