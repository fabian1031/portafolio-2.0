# Fabian Beltran — Portafolio

Portafolio personal desarrollado con React, TypeScript y Tailwind CSS v4. Diseño minimalista con paleta Walnut, modo oscuro/claro y animaciones con GSAP.

---

## Demo

> Próximamente en producción

---

## Stack técnico

| Categoría | Tecnología |
|-----------|-----------|
| Framework | React 18 + Vite |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 |
| Animaciones | GSAP + ScrollTrigger |
| Routing | React Router v6 |
| Formulario | Formspree API |
| Fuentes | Space Grotesk (local) |
| Control de versiones | Git + GitHub |

---

## Estructura del proyecto

```
src/
├── assets/
│   ├── icons/          # SVGs de tecnologías
│   └── img-project/    # Screenshots de proyectos
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Timeline.tsx
│   ├── Footer.tsx
│   ├── ChatWidget.tsx
│   └── ContactOffcanvas.tsx
├── contexts/
│   └── ThemeContext.tsx # Dark / light mode
├── data/
│   ├── projects.ts
│   └── skills.ts
├── hooks/
│   └── useActiveSection.ts
├── models/
│   └── index.ts        # Interfaces TypeScript
├── pages/
│   └── Home.tsx
├── router/
│   └── index.tsx
├── services/
│   └── contactService.ts
├── styles/
│   └── main.css        # Tailwind entry + tema Walnut
└── main.tsx
```

---

## Secciones

| Sección | Descripción |
|---------|-------------|
| Hero | Presentación, bio, CTAs y links sociales |
| Habilidades | Frontend, Backend y Herramientas con animaciones de hover |
| Proyectos | Galería con filtro por categoría y efecto de brillo magnético en borde |
| Trayectoria | Terminal estilo `terraform plan` con historial de carrera |
| Footer | Links de navegación y redes sociales |
| Widget flotante | Acceso rápido a formulario de contacto |

---

## Animaciones GSAP

| Sección | Efecto |
|---------|--------|
| Hero | Cascada de elementos al cargar |
| Habilidades | Pop-in con bounce por ícono + hover spring |
| Proyectos | Fade-in escalonado al scroll, transición animada al cambiar filtro |
| Trayectoria | Typewriter del comando + bloques con slide-in escalonado |

---

## Paleta de colores (Walnut)

| Token | Color | Uso |
|-------|-------|-----|
| `--color-accent` | `#A07850` | Acento principal |
| `--color-gray-50` | `#FAFAF8` | Fondo claro |
| `--color-gray-900` | `#1E1B18` | Fondo oscuro |
| `--color-gray-950` | `#141210` | Fondo más oscuro |

---

## Proyectos incluidos

| # | Proyecto | Categoría | Stack |
|---|---------|-----------|-------|
| 001 | Coroto | Fullstack | Java, Spring Boot, JavaScript |
| 002 | Sistema de Turnos | Backend | Java, POO |
| 003 | Agencia de Viajes | Frontend | JavaScript, Bootstrap |

---

## Instalación local

```bash
git clone https://github.com/fabian1031/portafolio.git
cd portafolio
npm install
npm run dev
```

---

## Contacto

- Email: fabian.beltranv@outlook.com
- LinkedIn: [fabian-andres-beltran-vargas](https://www.linkedin.com/in/fabian-andres-beltran-vargas-desarrollador-dev)
- GitHub: [fabian1031](https://github.com/fabian1031)

---

© 2026 Fabian Beltran
