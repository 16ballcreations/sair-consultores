# Despliegue en Cloudflare

Publicado el 28 dic 2026 sobre **Modularity · Vitrina** (`16bc-plataforma` v0.5.3), desde la rama `main`, en la **cuenta de 16 Ball**:

- Sitio: https://sair-consultores.16ballcreations.workers.dev (provisional, con `noindex`)
- Panel: `/admin` (no abre hasta poner la clave)
- Base `sair-consultores` (D1) y almacén `sair-consultores-medios` (R2)

GitHub Pages sigue mostrando la propuesta anterior desde la rama `propuesta`, que está congelada.

## Publicar cambios

```powershell
npm run build
```

```powershell
npx wrangler deploy
```

Los cambios de textos en `src/contenido/semilla/` **no** pisan lo que ya está en la base: `contenido-sembrar --remoto` solo agrega los bloques que falten. Un texto ya cargado se cambia en el panel, o con `--forzar pagina.bloque` (esto sí borra lo editado en ese bloque).

La clave del panel la escribe quien administre; no se comparte por chat:

```powershell
npx 16bc-plataforma poner-clave sair-consultores --produccion
```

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

## Pasar el sitio a la cuenta de SAIR

El repositorio también pasa a la cuenta de GitHub de SAIR (transferirlo desde 16ballcreations, o crearlo en su
cuenta y subir `main` y `propuesta`). Después, actualizar la tabla «Dónde vive cada cosa» de la skill
(`.claude/skills/sair-consultores-web/SKILL.md`) y `AGENTS.md` con las direcciones nuevas.

El dominio tiene que estar en la **misma cuenta** de Cloudflare que el sitio.

1. Pedir que nadie edite en el panel mientras se hace el cambio.
2. Exportar los textos de la cuenta de 16 Ball:

   ```powershell
   npx wrangler d1 export sair-consultores --remote --output tmp/sair-consultores.sql
   ```

3. Entrar con la cuenta de destino (`npx wrangler login`) y crear la base y el almacén:

   ```powershell
   npx wrangler d1 create sair-consultores
   ```

   ```powershell
   npx wrangler r2 bucket create sair-consultores-medios
   ```

   Poner el `database_id` nuevo en `wrangler.jsonc`.
4. Cargar los textos exportados (traen también las tablas: no hay que aplicar migraciones ni sembrar):

   ```powershell
   npx wrangler d1 execute sair-consultores --remote --file tmp/sair-consultores.sql
   ```

5. Copiar las imágenes subidas desde el panel, si las hay, de un almacén al otro.
6. Agregar el dominio a la cuenta y ponerlo en `astro.config.mjs` (`site` y `marca.dominio`). Cambiar también:
   - `og:image`, en `src/pages/index.astro`: hoy apunta a GitHub Pages.
   - La dirección del sitio en el manual, `public/marca/index.html`.
7. Publicar y volver a poner la clave del panel (ver «Publicar cambios»).
8. **Dominio:** en Cloudflare, Workers → `sair-consultores` → Settings → Domains & Routes → agregar el dominio.
9. **Indexación:** cuando SAIR apruebe la propuesta, quitar `noindex` de las páginas y del `robots`.
10. **GitHub Pages:** dejar en `propuesta` una página que redirija al dominio nuevo, para que los enlaces que ya se compartieron no se rompan.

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
