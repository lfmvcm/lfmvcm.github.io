# Portafolio Técnico — Luis Felipe Muñoz Valenzuela

Sitio web de portafolio profesional desplegado en **[lfmvcm.github.io](https://lfmvcm.github.io)**, construido con **Next.js (App Router + Static Export)**, **TypeScript** y **Tailwind CSS**.

## Características

- **Selector de Enfoque Híbrido con Deep-Linking (`?focus=...`):** Permite adaptar la vista principal y copiar enlaces directos según el perfil evaluado:
  - Vista Híbrida completa: `https://lfmvcm.github.io/`
  - Backend & Integraciones: `https://lfmvcm.github.io/?focus=backend`
  - Datos & SQL: `https://lfmvcm.github.io/?focus=datos`
  - IA & Automatización: `https://lfmvcm.github.io/?focus=ia`
  - ERP, SII & Liderazgo TI: `https://lfmvcm.github.io/?focus=erp`
- **Proyectos & Casos de Estudio:** Integración con repositorios públicos (`RevResol` + badge CI en vivo) y casos de estudio corporativos anonimizados (`LCE Conector`, integración Multi-ERP ↔ SII).
- **Blueprints de Arquitectura Interactivos:** Diagramas SVG de alta resolución con contexto, desafío, solución y decisiones técnicas.
- **Vista de CV Imprimible (`/cv`):** Formato limpio listo para imprimir o guardar en PDF desde el navegador.
- **Despliegue Continuo:** GitHub Actions compila el export estático (`out/`) y lo publica automáticamente en GitHub Pages.

## Desarrollo Local

```bash
npm install
npm run dev
```

## Build de Producción (Export Estático)

```bash
npm run build
```
