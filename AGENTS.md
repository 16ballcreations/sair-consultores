# Instrucciones para agentes

Este repositorio es el sitio de **SAIR Consultores** (hoy en https://sair-consultores.16ballcreations.workers.dev, provisional y sin indexar). Es un repositorio **público**. Antes de hacer cualquier cosa:

1. Lee **`MARCA.md`**: la guía de identidad. Manda sobre todo lo demás.
2. Lee y sigue **`.claude/skills/sair-consultores-web/SKILL.md`** (y sus referencias en `.claude/skills/sair-consultores-web/references/`).

Lo esencial, por si tu herramienta solo lee este archivo:

- **Los textos del sitio y los episodios de EDUCULTEC no están en estos archivos: están en la base de datos y se editan en el panel** (`/admin` → «Textos e imágenes»). Ahí entra SAIR con su clave. Tú no entras ni tocas la base: explicas paso a paso dónde está cada cosa y qué escribir.
- **Cambiar `src/contenido/semilla/` no cambia el sitio.** Es el texto de entrega; no lo edites para cambiar contenido.
- Unos pocos datos están escritos en el HTML (los enlaces de redes del pie y los botones de YouTube). Esos se preparan en git, **en una rama, nunca en `main`**, y los publica 16 Ball Creations. Lo que subes a git **no** se publica solo.
- **La guía manda.** Colores, tipografía y formas solo con los tokens de `public/assets/css/sair.css`; los textos, con el tono de `MARCA.md` (en el sitio, de usted). Los textos oficiales de `MARCA.md` se usan tal cual.
- El contacto publicado (correo y WhatsApp de la sección «Conversemos» y el destino del formulario) es el que eligió SAIR: no se cambia, no se agrega otro y no se publican más datos personales. Aquí no van notas internas, auditorías ni datos privados: el repositorio es público.
- **Nunca** corras `wrangler deploy`, `npm run deploy`, `wrangler d1 …`, `contenido-sembrar`, `poner-clave` ni nada con `--remote` o `--remoto`. No envíes el formulario de contacto para probar.
- Diseño, estructura, menú, servicios, esquema, manual de marca y configuración: los cambia 16 Ball. Explica y deja redactado el pedido.
- Soporte y cualquier problema: 16 Ball Creations, hola@16ballcreations.com. Todo se puede deshacer.
