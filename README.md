# Esteban Gabrielloni · Automatización, Datos e IA

Portafolio modular ("work-first") centrado en proyectos reales, tableros de datos, agentes y herramientas prácticas con IA.

[Portafolio](https://esteban2507.github.io/portfolio/) · [CV](https://esteban2507.github.io/CV-Esteban/) · [LinkedIn](https://www.linkedin.com/in/egabrielloni) · [English](README_EN.md)

## Proyectos incluidos

- **Automatización y BI:** [Control de pagos automatizado](pages/Proyecto1.html) · [Validación contable con VBA](pages/Proyecto3.html) · [KPIs de operaciones](pages/Proyecto2.html) · [Tablero de control de facturas](pages/Proyecto5.html) · [Análisis de ventas con Python](pages/Proyecto4.html)
- **IA y Agentes:** [Agente de conciliación de facturas](pages/agente-conciliacion-facturas-detalle.html) · [Auditor de facturas con IA](pages/auditor-facturas-detalle.html) · [Explorador de datos con IA](pages/explorador-datos-detalle.html) · [Generador de reportes ejecutivos](pages/generador-reportes-detalle.html)
- **Apps y Demos:** [Spendly](pages/spendly-detalle.html) · [API de traducción](pages/Proyecto6.html)

## Demos interactivas

Las tres demos tienen interfaz en español y funcionan con una clave API del visitante (Claude, Gemini o Groq). Usá únicamente ejemplos sintéticos o públicos.

| Proyecto | Ficha | Demo |
| --- | --- | --- |
| Auditor de facturas con IA | [Ficha](pages/auditor-facturas-detalle.html) | [Probar demo](pages/auditor-facturas.html) |
| Explorador de datos con IA | [Ficha](pages/explorador-datos-detalle.html) | [Probar demo](pages/explorador-datos.html) |
| Generador de reportes ejecutivos | [Ficha](pages/generador-reportes-detalle.html) | [Probar demo](pages/generador-reportes.html) |

## Desarrollo local

La portada y las fichas usan HTML, CSS y JavaScript nativo sin dependencias de compilación. GitHub Pages sirve los archivos estáticos directamente.

```sh
python -m http.server 8000
```

Abrí `http://localhost:8000/` para recorrer el sitio.

- `index.html`, `Estilo.css` y `portfolio.js` definen la portada tipo Bento Grid, los filtros rápidos por categoría y el modal de flujo.
- `pages/` contiene las fichas individuales, estilos dedicados (`project-pages.css`) y las demos interactivas.
- `sitemap.xml` y `robots.txt` definen las rutas públicas para buscadores.
