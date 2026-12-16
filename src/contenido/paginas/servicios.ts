/* Página «Servicios» (/servicios/). Generado por html-a-vitrina; se puede ajustar a mano. */
import { bloque, texto, textoRico, imagen, enlace, seo } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: "Servicios",
  ruta: "/servicios/",
  bloques: {
    seo: seo(),
    portada: bloque("Portada", {
      rotulo: texto({ etiqueta: "Rótulo · «Lo que hacemos»", max: 24 }),
      titulo: texto({ etiqueta: "Título · «¿Qué necesita su institución?»", max: 41 }),
      entrada: texto({ etiqueta: "Entrada · «Acompañamos a universidades, empresas,…»", max: 273 }),
    }),
    seccion: bloque("Sección", {
      subtitulo1: texto({ etiqueta: "Subtítulo 1 · «Cursos virtuales»", max: 26 }),
      texto1: texto({ etiqueta: "Texto 1 · «Diseño y desarrollo de…»", max: 72 }),
      subtitulo2: texto({ etiqueta: "Subtítulo 2 · «Diseño instruccional»", max: 30 }),
      texto2: texto({ etiqueta: "Texto 2 · «Experiencias de aprendizaje que…»", max: 90 }),
      subtitulo3: texto({ etiqueta: "Subtítulo 3 · «Plataformas de aprendizaje»", max: 37 }),
      texto3: texto({ etiqueta: "Texto 3 · «Implementación de aulas virtuales…»", max: 93 }),
      subtitulo4: texto({ etiqueta: "Subtítulo 4 · «Formación docente»", max: 27 }),
      texto4: texto({ etiqueta: "Texto 4 · «Talleres y programas para…»", max: 82 }),
      subtitulo5: texto({ etiqueta: "Subtítulo 5 · «Consultoría»", max: 21 }),
      texto5: texto({ etiqueta: "Texto 5 · «Innovación educativa y transformación…»", max: 104 }),
      subtitulo6: texto({ etiqueta: "Subtítulo 6 · «Investigación»", max: 23 }),
      texto6: texto({ etiqueta: "Texto 6 · «Acompañamiento en procesos de…»", max: 94 }),
    }),
    comoTrabajamos: bloque("Cómo trabajamos", {
      rotulo: texto({ etiqueta: "Rótulo · «Cómo trabajamos»", max: 25 }),
      titulo: texto({ etiqueta: "Título · «Acompañamos cada paso.»", max: 32 }),
      texto1: texto({ etiqueta: "Texto 1 · «El mismo método en…»", max: 126 }),
      subtitulo1: texto({ etiqueta: "Subtítulo 1 · «Escuchamos»", max: 20 }),
      texto2: texto({ etiqueta: "Texto 2 · «Entendemos a su institución,…»", max: 93 }),
      subtitulo2: texto({ etiqueta: "Subtítulo 2 · «Diseñamos»", max: 19 }),
      texto3: texto({ etiqueta: "Texto 3 · «Proponemos la solución y…»", max: 73 }),
      subtitulo3: texto({ etiqueta: "Subtítulo 3 · «Implementamos»", max: 23 }),
      texto4: texto({ etiqueta: "Texto 4 · «Construimos, probamos con usted…»", max: 62 }),
      subtitulo4: texto({ etiqueta: "Subtítulo 4 · «Acompañamos»", max: 21 }),
      texto5: texto({ etiqueta: "Texto 5 · «Formamos a su equipo…»", max: 75 }),
    }),
    noSabePorCualEmpezar: bloque("¿No sabe por cuál empezar?", {
      titulo: texto({ etiqueta: "Título · «¿No sabe por cuál…»", max: 37 }),
      texto1: texto({ etiqueta: "Texto 1 · «Cuéntenos qué quiere transformar…»", max: 117 }),
      boton1: texto({ etiqueta: "Botón 1 · «Conversemos»", max: 21 }),
    }),
  },
};
void texto; void textoRico; void imagen; void enlace; void seo;
