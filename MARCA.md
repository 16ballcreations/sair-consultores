# SAIR Consultores: identidad

Manual de marca v1.1, propuesta de 16 Ball Creations, noviembre de 2026. Reemplaza a la guía v1.0 (`/guia/`)
y es la base del sitio y de todo lo que salga después: redes, propuestas, presentaciones, EDUCULTEC.
Manual visual: `public/marca/index.html`. Lo marcado **(propuesta)** espera la aprobación de Ivonne Harvey y Saúl Lugo.

Precedencia: este archivo y sus tokens (`public/assets/css/sair.css`) > las instrucciones de cualquier skill > lo que ya
está publicado. Si el sitio contradice la guía, la guía tiene razón, pero no se corrige solo: se señala a 16 Ball.

## De dónde sale

SAIR ya tiene logotipo, colores y una historia muy clara. El manual no inventa nada, ordena tres cosas suyas:

1. **El logotipo de siempre**: la palabra SAIR con píxeles sobre la «I», CONSULTORES espaciado y el
   descriptor entre líneas dobles. No se redibuja; falta tenerlo en vector.
2. **Los píxeles de la «I»**: cuatro cuadros que suben en escalera hacia la derecha. Son el único recurso
   gráfico de la marca: la tecnología al servicio de las personas, construida pieza a pieza.
3. **Las cuatro letras**: Saúl, Aimara, Ivonne y Ruth en una servilleta, que después significaron
   Soluciones, Académicas, Innovadoras y Responsables. Son la personalidad y el tono.

## Esencia

- **Qué hace:** SAIR Consultores diseña soluciones innovadoras en educación, tecnología y consultoría, que
  impulsan el aprendizaje, la divulgación del conocimiento y la transformación de personas y organizaciones.
- **Propósito (propuesta):** diseñar soluciones educativas, tecnológicas y de consultoría que pongan a las
  personas en el centro y transformen realidades.
- **Promesa (propuesta):** acompañamos cada paso, desde la idea hasta que su gente aprende.
- **Lo que creemos:** la educación, el conocimiento y la innovación tienen sentido cuando generan
  oportunidades, ponen a las personas en el centro y contribuyen a transformar realidades.
- **Personalidad, las cuatro letras** (deciden cualquier duda):
  - **S · Soluciones:** concretos. Hablamos de lo que resolvemos y de cómo.
  - **A · Académicas:** rigurosos sin ser fríos. Lo complejo, en palabras simples y con fuentes.
  - **I · Innovadoras:** actuales. La tecnología, siempre al servicio de las personas.
  - **R · Responsables:** honestos. Cada cifra se comprueba y cada logro dice quién lo hizo.
- **A quién servimos primero:** instituciones educativas, universidades, empresas, organismos públicos y
  organizaciones sociales que quieren transformar cómo forman a su gente. También docentes, investigadores y
  profesionales que aprenden toda la vida. Valoran calidad, innovación, acompañamiento personalizado,
  soluciones a necesidades reales y enfoque humano. La marca siempre termina en lo mismo: **conversemos**.
- **Lo que hacemos** (lista del sitio; confirmar que es la oficial): cursos virtuales, diseño instruccional,
  plataformas de aprendizaje, formación docente, consultoría, investigación.
- **Somos / no somos:** cercanos, como quien acompaña / informales ni confianzudos · expertos que explican /
  académicos que se escuchan a sí mismos · optimistas con los pies en la tierra / vendedores de milagros ·
  orgullosos de nuestra historia migrante / víctimas de ella · claros y directos / llenos de siglas y anglicismos.
- **Palabras propias:** acompañar, personas, transformar, aprendizaje, conocimiento, sentido, investigar, oportunidades.
- **Lema (propuesta):** «Educación que transforma realidades.»
- **Lo que SAIR quiere que sienta su gente:** que nos reconozcan a la primera, que nos sientan auténticos y que
  les demos confianza.

### Una marca, tres voces

| Voz | Qué es | Dónde vive |
|---|---|---|
| SAIR Consultores | La empresa: servicios, proyectos, clientes, equipo | Web y redes de SAIR |
| EDUCULTEC | El podcast de SAIR: «Investigar con sentido». Sus créditos, temporadas y lema | YouTube, plataformas; siempre «producido por SAIR Consultores» |
| Ivonne Harvey | La marca personal de la cofundadora: trayectoria, títulos, cátedras | Sus perfiles personales, con su propia guía |

Regla: si un logro sigue siendo verdad aunque la persona dejara SAIR mañana, es de la persona; si sigue siendo
verdad aunque cambiara la dirección de la empresa, es de SAIR. La foto de Ivonne no va en perfiles de SAIR, y el
logo de SAIR no va en sus perfiles personales.

## Logotipo

- **Construcción:** la palabra SAIR en letras geométricas pesadas, el grupo de píxeles sobre la «I», un arco que
  sale de la «A» hacia la «R», CONSULTORES en mayúsculas muy espaciadas y el descriptor «SOLUCIONES ACADÉMICAS /
  INNOVADORAS Y RESPONSABLES» en dos líneas, la primera entre líneas dobles. Unidad **X = la altura de la «S»**.
- **Versiones:** principal, blanco sobre violeta SAIR o sobre el degradado. Clara, ciruela con los píxeles en
  turquesa, sobre lienzo o blanco (**el archivo no existe todavía**). Reducida, SAIR + píxeles sin CONSULTORES
  ni descriptor, para tamaños pequeños (**propuesta**, se recorta del vector).
- **Área de reserva:** una X libre alrededor. Nada entra ahí: textos, bordes, fotos u otros logos.
- **Tamaños mínimos:** completo, 120 px de ancho en pantalla y 30 mm impreso. Debajo, la versión reducida
  (mínimo 48 px · 12 mm). Debajo de eso, el sello.
- **Nunca:** deformarlo, rotarlo, cambiarle los colores, agregarle sombras o contornos, ponerlo sobre fotos con
  detalle sin una capa del degradado, redibujarlo con otra tipografía, usar capturas o imágenes pixeladas.
- **Archivo actual:** `public/assets/img/logo-sair-violeta.jpg` (900 px, con fondo). Se usa mientras llega el vector;
  no se amplía por encima de 900 px.

## Sello (propuesta)

Los cuatro píxeles del logotipo, blancos sobre un cuadrado violeta SAIR, en una retícula de 64. Va donde el
logotipo no cabe: favicon (SVG; PNG de 16, 32, 48 y 180 px), avatar de EDUCULTEC y marca de agua (esquina
inferior derecha, 8 % del lado corto, opacidad 80 %). En los perfiles de SAIR la foto sigue siendo el logotipo
completo. Archivo: `public/assets/img/marca/sello.svg`. Mínimo impreso: 8 mm.

## Color

| Token | Hex | Nombre | Uso |
|---|---|---|---|
| `--sair-violeta` | `#6C00B4` | Violeta SAIR | El color de la marca: logo, bloques de marca, títulos destacados |
| `--sair-noche` | `#2E0B52` | Violeta noche | Fondos profundos, pie de página, inicio del degradado |
| `--sair-ciruela` | `#9B2588` | Ciruela | Logo en versión clara, acentos cálidos, EDUCULTEC |
| `--sair-turquesa` | `#49A4AC` | Turquesa | La acción: botón principal y detalles. Siempre con texto oscuro |
| `--sair-tinta` | `#22162E` | Tinta | Texto principal. Nunca negro puro |
| `--sair-gris` | `#6B6177` | Gris ciruela | Texto secundario y notas |
| `--sair-lienzo` | `#F7F3FB` | Lienzo | Fondo de página |
| `--sair-blanco` | `#FFFFFF` | Blanco | Tarjetas y navegación, sobre el lienzo |
| `--sair-turquesa-osc` | `#2F7F87` | Turquesa oscuro | Enlaces y texto turquesa sobre **blanco** |
| `--sair-turquesa-claro` | `#8FD6DB` | Turquesa claro | Texto o detalles sobre violeta |
| `--sair-borde` | `#E4DCEC` | Borde | Líneas y campos |

- **Proporción:** lienzo y blanco 60 %, violetas 25 %, tinta y gris 10 %, ciruela 3 %, turquesa 2 %. Si el
  turquesa aparece en todas partes, deja de llamar a la acción.
- **El degradado firma:** `linear-gradient(100deg, #2E0B52 0%, #6C00B4 55%, #9B2588 100%)`, token
  `--sair-degradado`. Para portadas, encabezados y piezas de anuncio. Uno por pantalla o pieza, siempre de
  izquierda a derecha, y como capa sobre fotos que llevan texto.
- **Contrastes aprobados (WCAG):** tinta sobre blanco 17,2 y sobre lienzo 15,7 · blanco sobre violeta noche
  16,3, sobre violeta 9,1 y sobre ciruela 6,97 · turquesa claro sobre violeta noche 10,0 y sobre violeta 5,6 ·
  violeta sobre lienzo 8,3 · violeta noche sobre turquesa 5,6 (texto de botones) · gris sobre blanco 5,8 y
  sobre lienzo 5,3 · turquesa oscuro sobre blanco 4,7.
- **Nunca como texto:** turquesa sobre blanco (2,9) o lienzo (2,7) · blanco sobre turquesa (2,9) · ciruela
  sobre violeta noche (2,3) · violeta sobre violeta noche (1,8) · turquesa claro sobre claro (1,6).
- **Ojo:** turquesa oscuro sobre lienzo da 4,3, bajo el mínimo de 4,5 para texto normal. Sobre lienzo, el
  turquesa oscuro va de fondo con texto blanco (4,7): así son las etiquetas de sección del sitio, en píldora.
  Los enlaces de texto en turquesa oscuro, solo sobre blanco; sobre lienzo, en violeta (8,3).
- CMYK y Pantone son aproximados y se validan con una prueba de imprenta (ver el manual, 4.1).

## Tipografía

- **Plus Jakarta Sans** (Google Fonts, libre), en cuatro pesos: 800 títulos, 700 subtítulos y botones,
  500 frases destacadas, 400 texto. El contraste entre el título pesado y el texto ligero es la voz visual.
- **Escala:** título principal 52 px · 800 · interlínea 1,08 (36 px en móvil) · título de sección 36 px · 800 ·
  1,15 · subtítulo 24 px · 700 · 1,3 · destacado 20 px · 500 · 1,4 · texto 16–18 px · 400 · 1,6, máximo 70
  caracteres por línea · nota 12 px · 400 · 1,4. Etiquetas cortas en MAYÚSCULAS 12 px · 700 · interletrado 0,12 em.
- **Reglas:** sin mayúsculas sostenidas en títulos ni en el nombre; cursiva solo para títulos de obras y
  palabras en otro idioma; nunca letras decorativas de generadores (𝗮𝘀𝗶).
- **Sin Plus Jakarta Sans:** Word y PowerPoint, Montserrat para títulos y Arial para texto · correo, Arial
  14 px en tinta · imprenta, PDF con fuentes incrustadas.

## Los píxeles

- **De dónde salen:** los cuatro cuadros sobre la «I» del logotipo, en su misma disposición (uno suelto abajo,
  dos que forman una L y uno grande arriba a la derecha).
- **Construcción:** el grupo completo, nunca cuadros sueltos ni otra disposición. Esquinas apenas suaves.
  Color: blanco o turquesa claro sobre violeta y degradado; violeta sobre lienzo. Tamaño: entre 24 y 64 px de
  ancho en pantalla.
- **Movimiento (web):** se arma pieza a pieza, de abajo a la izquierda hacia arriba a la derecha, una sola vez
  al entrar en pantalla: 0,5 s cada pieza, 0,12 s entre una y otra (`.px` + `.encendida` en `sair.css`).
  Sin movimiento si el usuario lo pide (`prefers-reduced-motion`).
- **Dónde sí:** portadas y encabezados con el degradado, separador antes del título de una sección, cierre de
  una pieza de redes, miniaturas de EDUCULTEC.
- **Dónde no:** como viñeta de listas, como fondo repetido o patrón, junto al logotipo (ya los tiene), en
  colores que no son de la marca.
- **Tope:** un grupo por pieza o por pantalla, sin contar el del logotipo.

## Formas

Tarjetas con radio de 16 px, íconos en cuadrados redondeados de 12 px, campos de 8 px, botones en píldora. Ni
esquinas rectas ni círculos: el cuadro suave es de SAIR. Una sola acción principal en turquesa por pantalla;
las demás, con borde violeta o solo texto. Sombra única: `--sombra`. Espacios en múltiplos de 4 px.

## Tono

**Educadores que se volvieron empresa sin dejar de ser personas.** Expertos y cercanos a la vez.

- **Tratamiento por canal:** propuestas, contratos y correos a instituciones, **usted/ustedes**, formal y
  cálido, nombres y cargos correctos · sitio web, nosotros hablamos y al lector se le trata de **usted** en lo
  institucional («¿Qué necesita su institución?») o sin tratamiento («Conversemos») · redes de SAIR, **tú**,
  con preguntas y ejemplos · EDUCULTEC, **tú**, conversacional y curioso.
- **Sí:** frases cortas, una idea por frase · verbos de acción: diseñamos, acompañamos, formamos, investigamos ·
  cifras con fuente y fecha («más de 70 episodios desde 2024») · decir quién hizo qué · años como año de
  inicio («desde 2018»), que no caduca · «SAIR Consultores» y «EDUCULTEC» en texto normal.
- **No:** letras decorativas · superlativos sin prueba («líderes», «el más grande», «número uno») · logros
  personales presentados como de la empresa · jerga sin explicar (LMS, LXD, SCORM, e-learning) · el nombre en
  mayúsculas sostenidas · enlaces de terceros o formularios vencidos · «potenciar», «disruptivo», «sinergia».
- **Usa / evita:** acompañamos / brindamos soluciones integrales · educación virtual / e-learning ·
  aulas virtuales / LMS · su institución, su equipo / el cliente · desde 2018 / más de X años de experiencia ·
  conversemos / ¡contáctanos YA! · investigar con sentido / contenido de valor.
- **Cifras:** coma decimal, punto de miles (1.500), la fuente o la fecha al lado. Emojis: en redes, uno por
  texto como máximo y nunca en lugar de una palabra; 🎙️ solo para EDUCULTEC. En propuestas y correos, ninguno.
- **Firma de redes de SAIR (propuesta):** cierre con una pregunta o «Conversemos: el enlace está en la bio.»
  y, en su propia línea, `SAIR Consultores · Educación que transforma realidades`, seguida de
  `#SAIRConsultores` y, si aplica, `#EDUCULTEC`. Máximo cuatro etiquetas.
- **Texto de redes, en este orden:** 1 apertura (una pregunta o una frase concreta, sin mayúsculas sostenidas)
  · 2 cuerpo (dos o tres frases: qué aprende la gente, no qué hace la herramienta) · 3 quién (proyecto,
  institución o persona con su nombre, si dio permiso) · 4 cierre · 5 firma y etiquetas.
- **Respuestas:** dentro de un día hábil, con el nombre de la persona. Elogio: agradecer y sumar un dato
  concreto. Pregunta de precio: «Cada proyecto se diseña para su institución; le escribimos por mensaje
  directo.» (en redes, de tú: «te escribimos»). Primer mensaje: pedir institución, qué quieren transformar y
  plazos, y proponer una conversación. Queja: agradecer, pasar a privado ese mismo día. Nunca precios en público.

### Cómo nos nombramos

| Qué | Así sí | Así no |
|---|---|---|
| La empresa | SAIR Consultores | SAIR CONSULTORES, Sair consultores, SAIR Consultores EIRL, Grupo SAIR |
| El significado | Soluciones Académicas Innovadoras y Responsables | — |
| Razón social | SAIR Consultores E.I.R.L. (solo en facturas y contratos) | En redes o en la web |
| Usuario en redes (propuesta) | @sairconsultores en todas las redes | @sairconsultores_eirl |
| Fundación | Desde 2018 (idea en 2017, constituida en Perú en 2018) | «Más de X años» |
| Fundadores | Ivonne Harvey y Saúl Lugo, cofundadores | CEO, gerenta |
| Cargo de Ivonne | Dra. Ivonne Harvey, cofundadora y gerente general | CEO de SAIR, gerenta general |
| El podcast | EDUCULTEC, el podcast de SAIR Consultores | #EDUCULTEC como nombre, Educultec, letras decorativas |
| Lema del podcast | Investigar con sentido | — |
| Temporadas | Temporada 8, episodio 3 · en títulos: T8-03 | 8.ª Temporada, 8va. Temporada |

### Textos oficiales (úsalos tal cual)

- **Descripción corta** (bios y firmas): Soluciones en educación virtual, tecnología educativa y consultoría
  para instituciones que quieren transformar cómo forman a su gente.
- **Descripción media** (web, LinkedIn, presentaciones): SAIR Consultores diseña soluciones innovadoras en
  educación, tecnología y consultoría. Acompañamos a universidades, empresas, organismos públicos y
  organizaciones sociales a crear experiencias de aprendizaje que ponen a las personas en el centro. Nacimos en
  2017 de la amistad de cuatro educadores venezolanos y, desde 2018, trabajamos desde Perú con instituciones
  públicas y privadas.
- **Cita de los cofundadores** (fiel, sin cambiar palabras): «SAIR nació de la amistad, del conocimiento
  compartido y de las ganas de hacer las cosas de manera diferente. La migración nos obligó a reinventarnos,
  pero también nos dio la oportunidad de demostrar que los sueños pueden cruzar fronteras.» Ivonne Harvey y
  Saúl Lugo, cofundadores.
- **Créditos de EDUCULTEC (por confirmar):** Producido por SAIR Consultores · Conducción: Dra. Ivonne Harvey y
  Dra. Ruth Díaz Bello · Dirección: Saúl Lugo. Iguales en todas las plataformas.

## Imagen

- **Fotos reales** del equipo, de clientes (con permiso) y de sesiones de trabajo: personas aprendiendo,
  enseñando, conversando. Luz natural, encuadres cercanos, gente en acción y no posando.
- **Nunca:** fotos de banco con gente frente a computadoras, ilustraciones genéricas de «tecnología»,
  cerebros, circuitos, birretes volando.
- **Ritmo de un proyecto:** la sesión (personas trabajando) · el detalle (la pantalla, el material, la pizarra) ·
  el equipo o la institución · el resultado (con dato verificable y permiso).
- **Tratamiento:** color natural y cálido, blancos limpios, sin filtros de Instagram, sin viñeta, saturación
  −5 a −10. Sobre una foto con texto, capa del degradado firma al 80 % (o violeta noche al 70 %).
- **Personas:** solo con autorización; menores, nunca identificables. Ivonne y Saúl aparecen como
  cofundadores, no como la cara de cada publicación.
- **Real o ilustrativa:** si una imagen no es de SAIR (aliado, evento, generada con IA), se dice en el pie o
  en el texto. Crédito del fotógrafo cuando corresponda.

## Redes

- Nombre visible «SAIR Consultores», usuario @sairconsultores (propuesta), foto de perfil = logotipo
  principal, portada = degradado + lema + píxeles (nunca la foto de una persona), bio = descripción corta + web,
  enlaces revisados cada mes, un solo teléfono y un solo correo de la empresa en todas.
- **Pendiente:** SAIR aún no entrega ese correo ni ese teléfono. Mientras tanto, el sitio publica el correo y el
  WhatsApp de Ivonne Harvey, por decisión de SAIR. Cuando lleguen, se cambian en el sitio y en las redes.
- **Formato:** 4:5 (1080 × 1350 px) en el feed; 9:16 en historias y reels, con el texto dentro de la zona
  central 4:5; 16:9 (1280 × 720) en miniaturas de YouTube.
- **Ritmo de la cuadrícula:** servicio o proyecto, EDUCULTEC, persona o comunidad, y vuelta a empezar. Nunca
  dos piezas con el degradado seguidas.
- **Plantillas (tres, y no más):** portada de episodio EDUCULTEC (degradado, «T8-03», título del episodio,
  invitado, píxeles) · idea o cita (lienzo, la frase en 800, autor y fuente) · cierre de carrusel (violeta
  noche, «Conversemos», el enlace, el logotipo reducido).

## Lo que nunca se publica

Datos personales de Ivonne, de su familia o de terceros (celular personal, distrito, referencias) · precios en
público · logros personales como de la empresa · cifras, años o clientes sin confirmar · enlaces vencidos.

## Archivos

- `public/assets/css/sair.css`: tokens de color, tipografía, espacio y formas, componentes base y los píxeles.
- `public/assets/img/logo-sair-violeta.jpg`: logotipo principal (provisional, 900 px).
- `public/assets/img/marca/sello.svg`: sello de píxeles (propuesta).
- `public/marca/descargas/`: logotipo (JPG violeta y PNG blanco provisionales), sello y favicon para descargar,
  y la guía para terceros en PDF (su fuente está en `marca-pdf/`).
- Pendientes: logotipo principal y claro en SVG, versión reducida.

## Cambios

- v1.0 · noviembre de 2026 · Guía de marca (`/guia/`), 16 Ball Creations.
- v1.1 · noviembre de 2026 · Manual completo: esencia, logotipo con medidas, sello, contrastes medidos,
  los píxeles como recurso, tono por canal, imagen, redes, aplicaciones. 16 Ball Creations.
