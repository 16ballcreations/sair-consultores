# SAIR Consultores

Sitio y manual de marca de **SAIR Consultores** (Soluciones Académicas Innovadoras y Responsables),
preparados por [16 Ball Creations](https://16ballcreations.com).

- Manual de marca: `/marca/` — https://16ballcreations.github.io/sair-consultores/marca/ (v1.1, propuesta)
- Guía en texto: [`MARCA.md`](MARCA.md). **Manda sobre todo lo demás**
- Sitio: `/` — https://16ballcreations.github.io/sair-consultores/ (propuesta v1)

Astro sobre **Modularity · Vitrina**, con HTML y CSS propios.

## Ramas

- `main`: el sitio vigente, sobre **Modularity · Vitrina** (Astro + `16bc-plataforma`). **Aquí se trabaja.**
- `propuesta`: la versión estática anterior, congelada. GitHub Pages publica desde ahí. No se edita.

`main` se publica en https://sair-consultores.16ballcreations.workers.dev con `npx wrangler deploy`: ver [`DESPLIEGUE.md`](DESPLIEGUE.md).

## Estructura

| Ruta | Qué es |
|---|---|
| `MARCA.md` | La guía de marca en texto, para personas y agentes: esencia, logotipo, color, tipografía, tono, redes |
| `public/assets/css/sair.css` | **El sistema de marca**: colores, tipografía, espacios, formas, componentes base y los píxeles. Lo usan el manual y el sitio |
| `public/marca/` | El manual de marca, como página web con forma de documento |
| `public/guia/` | Redirección a `/marca/` (aquí estuvo la guía 1.0), para que no se rompan los enlaces compartidos |
| `public/assets/img/` | Logotipo, sello (`marca/sello.svg`) y fotos |
| `src/pages/index.astro`, `public/assets/css/sitio.css`, `public/assets/js/sitio.js` | La portada: servicios, historia, EDUCULTEC, aliados y el formulario de contacto |
| `src/pages/servicios/` | Índice de servicios y una página por servicio (`servicios/<servicio>/`). Su botón lleva al formulario con el tema ya elegido (`?tema=…#contacto`) |
| `src/pages/nosotros/` | Historia, línea de tiempo, misión, visión, valores y equipo |
| `src/pages/educultec/`, `public/assets/js/educultec.js` | El podcast: de qué va, créditos, episodio más reciente y todos los episodios por temporada |
| `src/contenido/semilla/` | **Los textos de todas las páginas.** Un archivo por página; los `*.externos.json` son notas y no se usan |
| `src/contenido/semilla/educultec.lista.json` | **Las temporadas y los episodios de EDUCULTEC.** Las cifras de la página salen de aquí |
| `src/contenido/paginas/` | El esquema: qué campos tiene cada página y su largo máximo |
| `src/pages/assets/data/` | Arma `/assets/data/educultec.json` desde el contenido |

## Cómo agregar un episodio de EDUCULTEC

Con el sitio desplegado, se hace en el panel (`/admin`). Antes del despliegue, se agrega al final de los
episodios en `src/contenido/semilla/educultec.lista.json`:

```json
{ "id": "ep_0099", "temporada": "8", "numero": "9", "fecha": "2026-11-12", "invitado": "Dra. Nombre Apellido", "titulo": "", "especial": "", "video": "CODIGO" }
```

`id` es único en la lista y `temporada` es el número de su temporada. `video` es lo que va después de
`watch?v=` en YouTube. `titulo` solo se usa en los programas especiales.
Para una temporada nueva, se agrega un objeto en `temporadas` con su `id`, `numero`, `lema` y `lista` (la
lista de reproducción de YouTube, o la página de directos si aún no existe).

## Reglas para trabajar en este repositorio

- Los valores de marca viven en `public/assets/css/sair.css`. Si cambias uno, actualiza `MARCA.md` y el manual.
- El tono, los nombres oficiales y los textos oficiales están en `MARCA.md`. Úsalos tal cual.
- Este repositorio es **público**: aquí no van auditorías ni notas internas. El único contacto publicado es el
  que SAIR eligió para el sitio (correo y WhatsApp de Ivonne Harvey).
  Esos documentos están fuera del repositorio, en la carpeta privada del cliente de 16 Ball Creations.

## Pendientes

- Formulario de contacto: llega a `ivonneharvey@gmail.com` por FormSubmit (formsubmit.co). El primer envío
  manda un correo de activación a esa dirección; hay que confirmarlo una vez para que empiecen a llegar.
- Lo que falta de SAIR (logotipo en vector, aprobación de propuestas, lista oficial de servicios, fotos,
  proyectos y clientes, entre otros): sección 11.2 del manual.
- Páginas internas (propuesta): validar con SAIR el detalle de cada servicio, la misión, la visión, los cargos
  del equipo y los créditos de EDUCULTEC. Faltan fotos del equipo (hoy, iniciales).
- EDUCULTEC: la temporada 7 tiene lista de reproducción incompleta en YouTube (6 de 10) y la 8 no tiene lista.
