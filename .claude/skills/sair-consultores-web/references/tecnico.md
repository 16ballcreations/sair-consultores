# Técnico · SAIR Consultores

## Cómo está hecho

- **Generador:** Astro 7 con el adaptador de Cloudflare; las 10 páginas son `.astro` en `src/pages/` con HTML y CSS propios (inicio, nosotros, EDUCULTEC, el índice de servicios y seis servicios).
- **Panel y contenido:** **Modularity · Vitrina**, el paquete `16bc-plataforma` v0.5.3 de 16 Ball (en `node_modules/16bc-plataforma`). Módulo `contenido`: el panel `/admin` y el editor visual.
- **Dónde vive el contenido:** en la base **D1** (`DB`, base `sair-consultores`). El almacén **R2** (`MEDIOS`, `sair-consultores-medios`) guarda lo que se suba en «Imágenes»; hoy ninguna página usa fotos del panel.
- **El esquema** (qué campos hay y su máximo): `src/contenido/esquema.ts` y `src/contenido/paginas/*.ts`.
- **La semilla** (el texto de entrega): `src/contenido/semilla/*.json`; `npm run semilla` la junta en `src/contenido/semilla.json`. El sitio la muestra solo si la base falla o si una sección no cumple el esquema. **Editarla no cambia lo publicado.** Los `*.externos.json` son notas y no se usan.
- **EDUCULTEC:** dos listas del panel, «Temporadas» y «Episodios». `/assets/data/educultec.json` se arma desde la base (`src/pages/assets/data/educultec.json.ts`) y `public/assets/js/educultec.js` pinta las pestañas, el episodio más reciente y las cifras de esa página.
- **Formulario de contacto:** en la portada (`#contacto`), enviado por **FormSubmit** (formsubmit.co) desde `public/assets/js/sitio.js`; si falla, abre el correo. Los botones de los servicios llegan con el tema elegido (`?tema=…#contacto`). **Captcha:** el de FormSubmit está apagado.
- **Estático, fuera del panel:** el manual `/marca/` (`public/marca/`), sus descargas (`public/marca/descargas/`, generadas con las herramientas de 16 Ball en `Docs/Marketing/herramientas/marca-descargas/`), la fuente del PDF para terceros (`marca-pdf/guia-terceros.html`), la redirección `/guia/`, los estilos, los scripts y las imágenes de `public/assets/`.
- **Caché:** las páginas se guardan 5 minutos; al publicar en el panel se borra la copia de respaldo y la página se pone al día en 5 minutos como mucho.
- **Alojamiento:** cuenta de Cloudflare de 16 Ball (provisional; el sitio y el repositorio pasarán a las cuentas de SAIR; si cambian las direcciones, manda la tabla de `SKILL.md`), Worker `sair-consultores` en `*.16ballcreations.workers.dev`, con `noindex`. No hay publicación automática desde git.

## Comandos

| Comando | Para qué | ¿Se puede? |
|---|---|---|
| `git pull`, `git switch -c cambios/<tema>`, `git status`, `git diff`, `git add`, `git commit`, `git restore`, `git revert` | Preparar un cambio de git en una rama | Sí |
| `git push -u origin cambios/<tema>` | Subir **la rama** para que 16 Ball la revise | Sí, si tienes permiso |
| `git push` a `main`, `git merge` a `main`, `git push --force` | — | **NUNCA** |
| `npm install` | Instalar dependencias (necesita acceso al paquete privado de 16 Ball) | Sí, si hace falta para construir |
| `npm run build` | Construir y verificar (junta la semilla, valida el esquema, construye y corre `verificar-puerta`) | Sí, antes de cada commit |
| `npm run dev` | Ver el sitio en local | Sí, pero sin base local muestra la semilla, no lo publicado |
| `npx wrangler deploy`, `npm run deploy` | Publicar el código | **NUNCA** (lo hace 16 Ball) |
| `npx wrangler d1 …` (cualquiera), `npm run d1:migrar` | Tocar la base | **NUNCA** |
| `npx 16bc-plataforma contenido-sembrar` (con o sin `--forzar`), `npm run contenido:sembrar`, `contenido-migrar` | Cargar o pisar contenido | **NUNCA**. `--forzar pagina.bloque` borra lo que SAIR editó |
| `npx 16bc-plataforma poner-clave`, `hash-clave`, `npm run poner-clave` | La clave del panel | **NUNCA** |
| Cualquier comando con `--remote` o `--remoto` | — | **NUNCA** |
| Enviar el formulario de `/#contacto` o llamar a formsubmit.co | — | **NUNCA** (le llega a SAIR) |
| Los scripts de `tmp/` y de `Docs/Marketing/herramientas/` | Herramientas de 16 Ball | **NUNCA** |

## No se toca

- **Configuración:** `astro.config.mjs`, `wrangler.jsonc`, `package.json`, `package-lock.json`, `.node-version`, `migrations/`.
- **El esquema y la semilla:** `src/contenido/` entero. Cambiar un campo o un máximo es una migración de 16 Ball.
- **Plantillas y lógica:** `src/pages/**` salvo los enlaces de la lista de abajo; `public/assets/js/` (incluido el destino del formulario en `sitio.js`); `public/assets/css/` (incluidos los tokens de `sair.css`).
- **Contacto:** el correo y el WhatsApp de la sección «Conversemos» y los temas del formulario.
- **Marca:** `MARCA.md`, `public/marca/` (manual y descargas), `public/guia/`, `marca-pdf/`, `public/assets/img/`.
- **Direcciones** (`/servicios/<servicio>/`, `/nosotros/`, `/educultec/`, `/marca/`, `/guia/`), las etiquetas `og:*` y `noindex`, el menú, las migas, la lista «Otros servicios», los íconos, las letras S·A·I·R y la firma de 16 Ball Creations.
- **Generados:** `dist/`, `.astro/`, `.wrangler/`, `tmp/` y `src/contenido/semilla.json` (este sí está en git, pero lo rehace `npm run build`: si el build lo cambia, **no** lo incluyas en tu commit; `git restore src/contenido/semilla.json`).
- **Secretos:** `.dev.vars` y cualquier clave. El repositorio es **público**: nada privado en ningún archivo ni en los mensajes de commit.

## Lo único que se cambia en git

Las direcciones de redes escritas en el HTML (no los textos de los botones, que están en el panel):

| Dato | Archivos |
|---|---|
| LinkedIn, Instagram, Facebook, YouTube de SAIR | El pie de las 10 páginas: `src/pages/index.astro`, `nosotros/index.astro`, `educultec/index.astro`, `servicios/index.astro` y `servicios/*/index.astro` |
| YouTube (canal) | `src/pages/index.astro`, botón de la sección del podcast |
| YouTube (directos, `…/streams`) | `src/pages/educultec/index.astro` (tres veces: botón de la portada, tarjeta del episodio más reciente y aviso sin JavaScript) |

Cambia **todas** las apariciones (búscalas con `git grep "<dirección vieja>"`). El Instagram solo cambia cuando SAIR cambie de verdad su usuario.

## Cómo se publica

- **El contenido** se publica desde el panel, con «Publicar». No hay paso de git.
- **El código** se publica a mano: 16 Ball junta la rama a `main` y corre `npm run build` y `npx wrangler deploy`. **Subir a git no publica nada**: no hay Cloudflare conectado al repositorio.
- Publicar código **no pisa** lo editado en el panel: la base es aparte.
- Si `npm run build` falla, no hay nada que publicar: no se sube el cambio.
- No hay vista previa pública del código; la vista previa del panel es solo para el contenido.

## Antes de subir algo a git

1. `git status` en `main`. Si hay archivos cambiados que no son tuyos, **detente** y avisa: no los mezcles en tu rama.
   Luego `git pull` (si la copia no tiene remoto, sáltalo y dilo) y `git switch -c cambios/<tema-corto>`.
   Si git no tiene nombre ni correo configurados, pregúntale a SAIR cuáles usar y pásalos solo a ese commit
   (`git -c user.name="…" -c user.email="…" commit …`); no cambies la configuración global.
2. El cambio, completo (todas las apariciones).
3. `npm run build`. Si no puedes correr comandos, revisa dos veces que solo cambiaste la dirección dentro de `href="…"` y que las comillas siguen cerradas.
4. Muestra qué cambia y dónde se verá. Espera el «sí» de SAIR.
5. `git add <archivo> <archivo>…` de esos archivos solamente (nunca `git add -A`, `git add .` ni `commit -a`) → `git commit -m "Redes: <qué cambió>"` (en español).
6. `git push -u origin cambios/<tema-corto>` si tienes permiso; si no, deja el commit en local.
7. Deja redactado el correo a 16 Ball (plantilla en `references/contenido.md`) con el nombre de la rama. El cambio se verá cuando 16 Ball lo publique.

`git show --stat` tiene que mostrar solo los archivos esperados.

## Deshacer

- **En el panel, antes de publicar:** ↶ (Ctrl+Z) o «Descartar cambios» (vuelve a lo publicado).
- **En el panel, ya publicado:** la sección → «Historial de esta sección» → «Restaurar al borrador» en la versión buena → «Publicar».
- **Un episodio agregado por error:** en «Episodios», el ✕ de ese episodio → «Publicar». La lista no puede quedar vacía.
- **En git, sin subir:** `git restore <archivo>`, o volver a `main` y borrar la rama (`git switch main`, `git branch -D cambios/<tema>`).
- **En git, ya publicado por 16 Ball:** `git revert <commit>` en una rama nueva y correo a 16 Ball.
- **Emergencias:** 16 Ball vuelve a la versión anterior del Worker desde Cloudflare y tiene el historial de la base.

Nada es irreparable.

## Cuándo llamar a 16 Ball

- Cualquier cambio de la columna «Solo 16 Ball» (`SKILL.md` → «Tu trabajo»).
- Los mensajes del formulario dejan de llegar.
- El panel no abre, pide una clave que no tienen o dice «No se pudo conectar con la base de datos del sitio».
- «Secciones que no cumplen el esquema» no baja a cero después de publicar.
- La página EDUCULTEC no muestra los episodios o el más reciente no es el correcto después de revisar el orden.
- Un texto publicado no aparece después de 10 minutos, o `npm run build` falla sin que tú hayas cambiado nada.
- Para publicar cualquier rama de git.

Correo: hola@16ballcreations.com (plantilla en `references/contenido.md`). En el panel, el enlace «soporte de 16 Ball» del pie abre su WhatsApp.
