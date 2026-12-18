# Orden Patrimonial — sitio web (React + TypeScript)

Migración de los exports de Divi (Inicio, Servicios, Contacto) a React + Vite + TypeScript,
con **modo oscuro** (botón a la izquierda de "Inicio").

## Cómo correrlo

```bash
npm install
npm run dev        # desarrollo  -> http://localhost:5173
npm run build      # producción  -> carpeta dist/
npm run preview    # probar el build
```

Requiere Node.js 18 o superior.

## Imágenes

Copie sus imágenes a `public/assets/img/` (ver `LEEME.txt` en esa carpeta para la lista).
Si falta alguna, el sitio no se rompe: muestra un recuadro de reemplazo.

## Dónde editar

| Qué                                   | Archivo                      |
|---------------------------------------|------------------------------|
| Teléfono, correo, direcciones, mapas  | `src/data/site.ts`           |
| Textos, materias, servicios           | `src/data/content.ts`        |
| Colores claro/oscuro                  | `src/styles/index.css` (variables al inicio) |
| Botón de modo oscuro                  | `src/components/ThemeToggle.tsx`, `src/hooks/useTheme.ts` |
| Preguntas frecuentes                  | `src/data/faq.ts`            |
| Botones flotantes (llamada, WhatsApp, subir) | `src/components/FloatingActions.tsx` (la flecha aparece al 90 %: constante `SHOW_TOP_AT`) |
| Slider de materias                    | `src/components/AreasCarousel.tsx` |
| Velocidad de los desplegables         | `--unfold-duration` en `src/styles/index.css` (1.5s por defecto) |

## Modo oscuro

- Respeta la preferencia del sistema la primera vez y recuerda la elección (`localStorage`).
- El tema se aplica antes de pintar la página, así no hay "parpadeo" blanco.
- Los mapas de Google se invierten con un filtro CSS en modo oscuro.

## Formulario de contacto

Sin servidor, el formulario abre el correo del visitante con el mensaje listo (`mailto:`).
Para envío directo, sustituya `handleSubmit` en `src/components/ContactForm.tsx`
por una llamada a Formspree, EmailJS o su propia API.

## Despliegue

Es una SPA con rutas (`/servicios`, `/contacto`). El hosting debe redirigir cualquier ruta a `index.html`
(en Netlify: `/* /index.html 200`; en Vercel: rewrites).
