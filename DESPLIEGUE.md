# Despliegue en Cloudflare (cuando haya cuenta y dominio)

El sitio ya está montado sobre **Modularity · Vitrina** (`16bc-plataforma` v0.5.3), en la rama `main`. Se probó en local y **todavía no está publicado**: falta la cuenta de Cloudflare de SAIR y su dominio. Mientras tanto, GitHub Pages sigue publicando la propuesta estática desde la rama `propuesta`, que está congelada.

## Qué cambió respecto a la versión estática

- **Las 10 páginas son `.astro`** con el **mismo HTML**, en `src/pages/`: inicio, nosotros, EDUCULTEC, el índice de servicios y las 6 páginas de servicio. Se comprobaron contra GitHub Pages: el mismo texto, etiquetas, enlaces e imágenes.
- **Los textos e imágenes** salen del módulo de contenido:
  - el esquema está en `src/contenido/esquema.ts` y `src/contenido/paginas/`, generado con `marcar-auto` y `convertir` de html-a-vitrina;
  - la semilla con los textos de hoy está en `src/contenido/semilla/`, y `npm run semilla` la junta.
- **EDUCULTEC:** las temporadas y los episodios se editan en el panel, como dos listas. Cada episodio lleva el número de su temporada. `/assets/data/educultec.json` se arma desde el contenido (`src/pages/assets/data/educultec.json.ts`) y sale idéntico al archivo estático, así que `assets/js/educultec.js` no cambió.
- **El pie** (la descripción de SAIR) está en «Datos generales»: se edita una vez y cambia en todas las páginas.
- **El formulario de contacto** sigue enviando por FormSubmit desde `assets/js/sitio.js`, sin cambios.
- **El manual de marca** (`/marca/`) y la redirección `/guia/` son estáticos, en `public/`.
- **Cambio de contenido:** dos descripciones para Google pasaban del máximo de 155 caracteres y se recortaron.
  - Inicio: «SAIR Consultores: educación virtual, tecnología y consultoría para instituciones que quieren transformar cómo forman a su gente. Desde 2018, en Perú.»
  - EDUCULTEC: se quitó «Todos los episodios por temporada.».
- **No editables, por diseño:**
  - el menú y la marca de la barra;
  - las migas;
  - los botones del formulario y sus campos;
  - el correo y el WhatsApp de contacto (su enlace va en el HTML);
  - las letras S·A·I·R;
  - los números 01–04;
  - los íconos;
  - lo que pinta `educultec.js` (último episodio y cifras);
  - la firma de 16 Ball Creations.

## Pasos, con la cuenta de SAIR

1. `npx wrangler login` con la cuenta de SAIR.
2. Crear la base y el bucket:

   ```powershell
   npx wrangler d1 create sair-consultores
   ```

   ```powershell
   npx wrangler r2 bucket create sair-consultores-medios
   ```

   Poner el `database_id` en `wrangler.jsonc`.
3. En `astro.config.mjs`, poner el dominio en `site` y en `marca.dominio`.
4. Aplicar las migraciones y cargar los textos:

   ```powershell
   npx wrangler d1 migrations apply sair-consultores --remote
   ```

   ```powershell
   npx 16bc-plataforma contenido-sembrar --remoto
   ```

5. La clave del panel: `npx 16bc-plataforma poner-clave sair-consultores --produccion`. La escribe quien administre; no se comparte por chat.
6. Publicar: `npm run build` y luego `npx wrangler deploy`.
7. **Dominio:** en Cloudflare, Workers → `sair-consultores` → Settings → Domains & Routes → agregar el dominio.
8. **Indexación:** cuando SAIR apruebe la propuesta, quitar `noindex` de las páginas y del `robots`.
9. **GitHub Pages:** dejar en `propuesta` una página que redirija al dominio nuevo, para que los enlaces que ya se compartieron no se rompan, por ejemplo el del sitio de Ivonne Harvey.

## Probar en local

```powershell
npm run build
```

```powershell
npx wrangler d1 migrations apply sair-consultores --local
```

```powershell
npx 16bc-plataforma contenido-sembrar --local
```

Después, `npx wrangler dev --config dist/server/wrangler.json`, con `ADMIN_CLAVE_HASH` en `.dev.vars` (entre comillas simples).
