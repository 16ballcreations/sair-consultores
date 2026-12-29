# Recetas de contenido · SAIR Consultores

Casi todo se hace en el **panel**: SAIR edita y publica, tú redactas y guías. Antes de cualquier receta, lee `MARCA.md` (sobre todo «Tono», «Cómo nos nombramos» y «Textos oficiales») y `references/marca.md`.

## El panel, pantalla por pantalla

Así se ve (nombres reales del panel, versión `16bc-plataforma` v0.5.3):

1. **Entrar:** `https://sair-consultores.16ballcreations.workers.dev/admin` → la clave. La clave es solo de SAIR: **nunca la pidas ni la escribas tú**. Si se olvidó, la pone de nuevo 16 Ball.
2. **Inicio del panel:** «Buenos días, Ivonne» y la lista «Lo que necesita atención»:
   - «Secciones con cambios sin publicar»: borradores que todavía no se ven en la página.
   - «Secciones que no cumplen el esquema»: si no es cero, la página muestra el texto de entrega. Se arregla publicando de nuevo esa sección; si sigue, a 16 Ball.
3. **Menú:** «Inicio» · **«Textos e imágenes»** (el editor) · «Imágenes» (biblioteca; hoy el sitio no tiene fotos editables). Arriba a la derecha, «Ver el sitio» y «Salir».
4. **El editor** («Textos e imágenes»):
   - **Barra de arriba:** el **selector de página** (Datos generales, Inicio, Nosotros, Servicios, Servicio · Cursos virtuales, Servicio · Diseño instruccional, Servicio · Plataformas de aprendizaje, Servicio · Formación docente, Servicio · Consultoría, Servicio · Investigación, EDUCULTEC) · «Escritorio / Tablet / Móvil» · ↶ ↷ (deshacer y rehacer) · el estado («Todo guardado», «Guardando…») · la versión («Borrador v3» o «Publicado v3») · «Vista completa» · **«Publicar»**.
   - **Izquierda, «Secciones»:** las secciones de la página. Un **●** marca las que tienen cambios sin publicar.
   - **Centro:** la página real. **Clic en un texto** y se abre su campo a la derecha.
   - **Derecha:** la sección elegida, con pestañas **«Textos»** e **«Ítems»** (listas). Cada campo tiene su nombre con el texto de entrega entre comillas («Título · «Acompañamos cada paso.»») y su contador (`45/110`); en rojo, se pasó. Al final, «Historial de esta sección» y «Descartar cambios».
   - **En el celular:** tres botones arriba, «Secciones», «Editar» y «Vista previa».
5. **Publicar:** «Publicar» → la lista de secciones con cambios, marcadas → «Publicar todo» o «Publicar las marcadas». Afuera puede tardar hasta 5 minutos.

Lo que se escribe se guarda solo, como borrador. Si se cierra la pestaña sin conexión, al volver aparece «Hay cambios sin guardar de la última vez» → «Recuperar».

**Negritas:** algunos campos (los «Detalle» de la portada, el «Texto 1» de Misión) admiten negrita con el botón **N**; en el campo se ve como `**así**`. Deja los asteriscos como están.

## Nombres → dónde está en el panel

Verificado contra `src/contenido/esquema.ts` y `src/contenido/paginas/`. **Si un pedido puede referirse a más de una cosa, pregunta antes.**

### Páginas

| Lo que dice SAIR | Página del panel (identificador) | Dirección |
|---|---|---|
| «el pie», «la descripción de abajo» | Datos generales (`sitio`) → Pie (todas las páginas) (`pie`) | Todas las páginas |
| «la portada», «la página principal» | Inicio (`inicio`) | `/` |
| «nosotros», «la historia», «misión y visión», «el equipo» | Nosotros (`nosotros`) | `/nosotros/` |
| «la página de servicios» | Servicios (`servicios`) | `/servicios/` |
| «el podcast», «la página de EDUCULTEC», «los episodios» | EDUCULTEC (`educultec`) | `/educultec/` |

### Los seis servicios

| Servicio | Página del panel (identificador) | Dirección | Tema del formulario |
|---|---|---|---|
| Cursos virtuales | Servicio · Cursos virtuales (`servicioCursosVirtuales`) | `/servicios/cursos-virtuales/` | Cursos virtuales |
| Diseño instruccional | Servicio · Diseño instruccional (`servicioDisenoInstruccional`) | `/servicios/diseno-instruccional/` | Diseño instruccional |
| Plataformas de aprendizaje («aulas virtuales», «Moodle») | Servicio · Plataformas de aprendizaje (`servicioPlataformasDeAprendizaje`) | `/servicios/plataformas-de-aprendizaje/` | Plataformas de aprendizaje |
| Formación docente («talleres para profes») | Servicio · Formación docente (`servicioFormacionDocente`) | `/servicios/formacion-docente/` | Formación docente |
| Consultoría | Servicio · Consultoría (`servicioConsultoria`) | `/servicios/consultoria/` | Consultoría |
| Investigación («tesis», «asesoría metodológica») | Servicio · Investigación (`servicioInvestigacion`) | `/servicios/investigacion/` | Investigación |

Cada página de servicio tiene las mismas secciones: **Portada** (`portada`), **Qué incluye** (`queIncluye`), **Cómo lo trabajamos** (`comoLoTrabajamos`), **Otros servicios** (`otrosServicios`, solo rótulo y título: la lista de servicios es fija) y **¿Hablamos de …?** (`hablamosDeConsultoria`, `hablamosDeCursosVirtuale`, `hablamosDeDisenoInstrucc`, `hablamosDeFormacionDocen`, `hablamosDeInvestigacion`, `hablamosDePlataformasDeA`).

### Secciones de las demás páginas

| Página | Secciones del panel (identificador) |
|---|---|
| Inicio | SEO (Google y redes) (`seo`) · Portada (`portada`) · Lo que hacemos (`loQueHacemos`) · Por qué SAIR (`porQueSair`) · Nuestra historia (`nuestraHistoria`) · Cómo trabajamos (`comoTrabajamos`) · El podcast de SAIR Consultores (`elPodcastDeSairConsultor`) · Hemos trabajado junto a (`hemosTrabajadoJuntoA`) · Conversemos (`conversemos`) |
| Nosotros | SEO · Portada · Nuestra historia (`nuestraHistoria`) · El camino (`elCamino`) · Misión (`mision`, con la visión y «Lo que creemos») · Nuestros valores (`nuestrosValores`) · Quiénes somos (`quienesSomos`) · ¿Construimos algo juntos? (`construimosAlgoJuntos`) |
| Servicios | SEO · Portada · Sección (`seccion`, los seis servicios en tarjetas) · Cómo trabajamos (`comoTrabajamos`) · ¿No sabe por cuál empezar? (`noSabePorCualEmpezar`) |
| EDUCULTEC | SEO · Portada · De qué va (`deQueVa`, con los créditos) · El episodio más reciente (`elEpisodioMasReciente`, solo el rótulo) · Todos los episodios (`todosLosEpisodios`) · Junto a (`juntoA`) · ¿Quiere proponer un invitado o un tema? (`quiereProponerUnInvitado`) · **Temporadas** (`temporadas`) · **Episodios** (`episodios`) |

## Un episodio nuevo de EDUCULTEC

**Dónde:** «Textos e imágenes» → página **EDUCULTEC** → sección **Episodios** → pestaña **«Ítems»** → **«Agregar episodio»** (al final de la lista, que es larga: baja hasta el botón). Se abre «Episodio N» con sus campos vacíos.

| Campo en el panel | Qué va | Máximo |
|---|---|---|
| Temporada (número) | El número de su temporada, **igual** que el «Número» de esa temporada en «Temporadas» (`8`, no `T8` ni `8va`) | 1 a 2 |
| Número de episodio | El número dentro de la temporada (`9`) | 1 a 3 |
| Fecha | `AAAA-MM-DD`, la de la emisión | 10 exactos |
| Invitado o invitada | Con su título como se presenta («Dra. …», «Prof. …», «Mg. …»), nombre y apellido | 90 |
| Título (si no hay invitado) | Solo en programas especiales o sin invitado | 120 |
| Especial | `sí` si es un programa especial; si no, vacío | 2 |
| Código del video | Lo que va después de `watch?v=` en YouTube (`IKSulYB_xcE`). En un enlace corto `youtu.be/CODIGO` o de directo `youtube.com/live/CODIGO`, es lo que va después de la barra. Nunca lo que sigue a `?` o `&` (`?si=…`, `&t=…`) | 20 |

Ejemplo real (el último episodio cuando se entregó el sitio; el panel puede tener más):

```
Temporada (número): 8
Número de episodio: 8
Fecha: 2026-11-05
Invitado o invitada: Prof. Carlos Colina
Título (si no hay invitado): (vacío)
Especial: (vacío)
Código del video: IKSulYB_xcE
```

- **El orden sí importa:** el sitio toma como «el episodio más reciente» el **último de la lista** de la temporada más alta, y lista los episodios en el orden del panel. Agrega siempre al final; si quedó fuera de lugar, muévelo con ↑ ↓.
- **Sin código de video no se agrega:** la tarjeta del episodio más reciente y su miniatura salen del código. Si el video todavía no existe en YouTube, espera.
- Las cifras de la página EDUCULTEC (temporadas y episodios) se calculan solas. **Las de la portada no**: ver «Datos que viven en varios lugares».
- **Revisar después:** `/educultec/` (el episodio más reciente arriba, la pestaña de la temporada) y que el enlace abra el video.

## Una temporada nueva

**Dónde:** página **EDUCULTEC** → sección **Temporadas** → «Ítems» → **«Agregar temporada»**.

| Campo | Qué va | Máximo |
|---|---|---|
| Número | `9` | 1 a 2 |
| Lema | El lema de la temporada, tal como lo anuncia SAIR | 90 |
| Lista de reproducción en YouTube | La lista de la temporada; si todavía no existe, la página de directos `https://www.youtube.com/@sairconsultores/streams` (así está la 8) | — |
| Nota | Opcional, una frase («Temporada en curso: episodio nuevo cada jueves.») | 200 |

- Ábrela **junto con su primer episodio** (receta anterior, con «Temporada (número)» igual al número nuevo) y publica las dos secciones juntas.
- Pregunta si la temporada anterior deja de estar «en curso»: su «Nota» se cambia o se vacía.
- El sitio nombra las temporadas en palabras hasta la **décima**. Antes de la temporada 11, pídele a 16 Ball que lo amplíe.
- Después, actualiza las cifras de la portada (ver abajo).

## Cambiar un texto

1. Página y sección según las tablas de arriba → clic en el texto en la vista previa.
2. Redacta el texto nuevo **dentro del máximo**, de usted, con el tono de `MARCA.md`. El nombre del campo muestra el texto de entrega entre comillas: úsalo para confirmar que es el campo correcto.
3. Muéstralo, SAIR lo pega, revisa «Móvil» y «Escritorio», y pulsa «Publicar».

Si no cabe en el máximo, el panel no deja publicar: acórtalo, no pidas subir el máximo (eso es 16 Ball).

**Textos oficiales:** si el campo contiene un texto oficial de `MARCA.md` (descripción corta del pie, cita de los cofundadores), **no se reescribe**. Si SAIR quiere cambiarlo, primero cambia la guía (16 Ball), después el sitio.

## Los servicios

- **Cambiar lo que dice un servicio** (qué incluye, para quién, lo que recibe): en su página «Servicio · …», secciones «Portada» y «Qué incluye». Es lo normal y es del panel.
- **La descripción corta del servicio** vive en **dos** lugares del panel, con una trampa de numeración:
  - Inicio → Lo que hacemos → «Subtítulo N» y **«Texto N+1»** (el «Texto 1» es la introducción de la sección: Cursos virtuales es Subtítulo 1 + Texto 2).
  - Servicios → Sección → «Subtítulo N» y **«Texto N»** (aquí van parejos).
- **Renombrar, agregar o quitar un servicio** es de 16 Ball: el nombre también está en las migas, en la lista «Otros servicios» de las otras cinco páginas, en los temas del formulario y en los botones que eligen el tema (`?tema=…`), y la dirección de la página sale del nombre. Además, `MARCA.md` dice que la lista de servicios está por confirmar como la oficial.

## SEO (lo que sale en Google)

Cada página tiene **«SEO (Google y redes)»**: «Título en Google» (máximo 60) y «Descripción en Google» (máximo 155). De usted o sin tratamiento, con «SAIR Consultores» escrito así. El sitio hoy **no se indexa** (`noindex`) hasta que SAIR apruebe la propuesta.

«Imagen al compartir» existe en el panel pero **el sitio no la usa** (la imagen para redes es fija). Cambiarla es pedido para 16 Ball.

## Datos que viven en varios lugares

Cámbialos en **todos** sus lugares o en ninguno, y pregunta si el cambio va en todas partes.

| Dato | Dónde, en el panel | En el HTML (git, lo publica 16 Ball) | Fuera de este sitio |
|---|---|---|---|
| **Cifras de EDUCULTEC** («8 temporadas», «Más de 70 episodios») | Inicio → Portada → «Detalle 2» y «Detalle 3» · Inicio → El podcast de SAIR Consultores → «Dato 1» y «Dato 2» | — (la página EDUCULTEC las calcula sola) | **El sitio de Ivonne Harvey** (su panel: Inicio → EDUCULTEC y Lo que hago): que diga lo mismo. Avísale |
| Día y hora en vivo («Jueves, 9:00 a. m.») | Inicio → El podcast → «Dato 4» y «Detalle 4» · EDUCULTEC → De qué va → «Valor 4», «Dato 2», «Detalle 4» · la «Nota» de la temporada en curso | — | Sitio de Ivonne (Inicio → EDUCULTEC → «Cifra 3») |
| Créditos de EDUCULTEC (conducción, dirección) | EDUCULTEC → De qué va («Nombre/Valor 1 a 3») · Nosotros → Quiénes somos | — | Sitio de Ivonne (Inicio → EDUCULTEC → «Quiénes conducen»). `MARCA.md`: «iguales en todas las plataformas» y **por confirmar** |
| Descripción corta de un servicio | Inicio → Lo que hacemos · Servicios → Sección (ver «Los servicios») | — | — |
| El método (Escuchamos, Diseñamos, Implementamos, Acompañamos) | Inicio → Cómo trabajamos · Servicios → Cómo trabajamos (aquí «Texto 1» es la introducción) · cada servicio → Cómo lo trabajamos (seis) | — | Los textos ya varían un poco entre páginas; pregunta si el cambio va en las ocho |
| Las cuatro letras (Soluciones, Académicas, Innovadoras, Responsables) | Inicio → Por qué SAIR · Nosotros → Nuestros valores | — | `MARCA.md` → Personalidad |
| La historia y la **cita de los cofundadores** (oficial) | Inicio → Nuestra historia · Nosotros → Nuestra historia y El camino | — | `MARCA.md` → Textos oficiales |
| Aliados (CICSTEP, Le Sphinx…) | Inicio → Hemos trabajado junto a (tres) · EDUCULTEC → Junto a (dos) | — | Agregar uno es estructura: 16 Ball |
| Descripción corta de SAIR (oficial) | Datos generales → Pie: **una vez**, cambia en todas las páginas | — | `MARCA.md`, bios de redes |
| Redes de SAIR (LinkedIn, Instagram, Facebook, YouTube) | — | El pie de las **10 páginas** (`src/pages/**/index.astro`); YouTube también en el botón «Ver en YouTube» de Inicio y en EDUCULTEC (`/streams`, tres veces) | **El sitio de Ivonne**, `/enlaces/` → SAIR Consultores (su panel) · el manual `/marca/`: 16 Ball |
| Correo y WhatsApp de contacto, destino del formulario | — (no editables) | `src/pages/index.astro` y `public/assets/js/sitio.js` | Guía PDF para terceros. **Solo 16 Ball** (FormSubmit pide activar el correo nuevo) |

Las cifras se escriben solo si están confirmadas, con el formato de `MARCA.md`: «Más de 70 episodios desde 2024», «+70». **Valor por defecto:** se cuentan **todos** los ítems de la sección «Episodios», programas especiales incluidos (es la misma cifra que calcula la página EDUCULTEC), y se redondea a la decena de abajo («Más de 70» hasta el 79; al llegar a 80, «Más de 80»). **Cada vez que agregues un episodio**, revisa con SAIR si el total cruzó una decena o si empezó una temporada nueva: entonces toca cambiar Inicio → Portada («Detalle 2» y «Detalle 3») y Inicio → El podcast («Dato 1» y «Dato 2»), y avisar a Ivonne para su sitio.

## El manual de marca y las descargas

`/marca/` es el manual (estático), v1.1, propuesta. Desde ahí se descargan el logotipo (provisional: JPG violeta y PNG blanco, en ZIP), el favicon (ZIP), el sello en 1080 px y la **guía para terceros en PDF**, todo en `public/marca/descargas/`. Si alguien le pide a SAIR su logo o su guía de marca, dale el enlace: `https://sair-consultores.16ballcreations.workers.dev/marca/`. Cambiar el manual, la guía o las descargas es de 16 Ball (se generan con sus herramientas): no los edites a mano.

## Valores por defecto

- **Fecha de un episodio:** la de la emisión en vivo (jueves). Si dicen «este jueves» o «ayer», calcula la fecha, escríbela completa («jueves 12 de noviembre de 2026») y confírmala; si puede ser dos jueves distintos (dicho un lunes, o en fiestas), pregunta cuál. Si no la saben, pregunta.
- **Número de episodio:** el siguiente al último de esa temporada **en el panel**. Tú no ves el panel y la semilla del repositorio es vieja: pídele a SAIR que te diga el último episodio de la lista (temporada, número e invitado) antes de proponer el nuevo.
- **Invitado:** como aparece en la miniatura o el título del video; pregunta si falta el título académico.
- **Especial:** vacío.
- **Lista de una temporada nueva:** la página de directos, hasta que exista la lista.
- **Publicar:** «Publicar las marcadas» solo con lo aprobado; si hay borradores viejos que no reconocen, no los publiques: pregunta.

## Cuando un pedido choca con las reglas

**Una frase o un dato que rompe una regla del negocio** (un precio, «somos líderes», «el número uno», una cifra o un cliente sin confirmar, un logro personal de Ivonne como de la empresa, el celular personal de alguien, jerga sin explicar como «LMS» o «e-learning», el nombre en mayúsculas, un texto oficial reescrito):
1. Esa parte no se publica.
2. Explica por qué en una frase, citando `MARCA.md` («Tono», «Cómo nos nombramos», «Lo que nunca se publica»).
3. Propón una alternativa en la voz de SAIR, marcada como propuesta («Propuesta: …»).
4. Lo demás del pedido sigue adelante.

**Un cambio fuera de las recetas** (un servicio nuevo o renombrado, una persona más en el equipo, fotos, un aliado más, otro correo o WhatsApp, otro tema en el formulario, cambiar el orden o el diseño, otro color, el dominio, quitar el `noindex`, la imagen al compartir, la temporada 11): explica qué implica y deja redactado el correo:

```
Asunto: Pedido para el sitio de SAIR Consultores: <qué quiere, en pocas palabras>

Hola, equipo de 16 Ball:
Queremos <el cambio, con sus palabras>, porque <para qué lo quieren>.
Dónde: <página o sección>.
<Si hay rama en git: «Dejamos el cambio preparado en la rama cambios/<tema>».>
¿Nos ayudan a evaluarlo?
<nombre>, SAIR Consultores
```

Se envía a hola@16ballcreations.com. Tú no lo envías: lo dejas listo.

## Datos que todavía no existen

**No los inventes.** Si un pedido los necesita, dilo y deja el espacio pendiente:

- **El logotipo en vector** (y la versión clara y la reducida): hoy solo hay un JPG de 900 px.
- **La lista oficial de servicios**: la del sitio está por confirmar.
- **Fotos del equipo** (hoy, iniciales), de proyectos y de sesiones; **proyectos y clientes** con permiso.
- **Un correo y un teléfono de la empresa**: el contacto publicado es el de Ivonne, elegido por SAIR.
- **Su dominio** propio: el sitio está en la dirección provisional de 16 Ball.
- **Listas de reproducción** completas: la temporada 7 tiene 6 de 10 episodios; la 8 no tiene lista.
- **La aprobación** de lo marcado «(propuesta)» o «por confirmar» en `MARCA.md` (propósito, promesa, lema, sello, usuario @sairconsultores, firma de redes, créditos de EDUCULTEC).
