// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import plataforma16bc from '16bc-plataforma';
import { menuAsistente } from './scripts/menu-asistente.mjs';

const entorno = /** @type {Record<string, string | undefined>} */ (/** @type {any} */ (globalThis).process?.env ?? {});

// El sitio de SAIR Consultores con el panel de Modularity · Vitrina: las páginas
// leen sus textos de D1 (módulo de contenido) y el manual de marca (/marca/) y
// la redirección /guia/ siguen siendo HTML estático en public/.
export default defineConfig({
  site: entorno.SITE_URL ?? 'https://sair-consultores.16ballcreations.workers.dev',
  output: 'static',
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  // El HTML sale con los mismos espacios que la página estática (Astro 7 por defecto usa 'jsx').
  compressHTML: false,
  trailingSlash: 'ignore',
  // «Asistente» en el menú del panel (src/pages/admin/asistente/).
  vite: { plugins: [menuAsistente()] },
  integrations: [
    plataforma16bc({
      marca: {
        nombre: 'SAIR Consultores',
        logo: '/assets/img/marca/sello.svg',
        // El violeta SAIR (MARCA.md): el panel usa el color del cliente.
        acento: '#6C00B4',
        // WhatsApp de 16 Ball (soporte del panel), no el del cliente.
        soporte: '573104949979',
        // Provisional hasta tener su dominio.
        dominio: 'sair-consultores.16ballcreations.workers.dev',
      },
      panel: { saludo: 'Ivonne' },
      modulos: ['contenido'],
      contenido: {},
    }),
  ],
});
