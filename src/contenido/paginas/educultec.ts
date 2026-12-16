/* Página «EDUCULTEC» (/educultec/). Generado por html-a-vitrina; se puede ajustar a mano. */
import { bloque, texto, textoRico, imagen, enlace, seo } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: "EDUCULTEC",
  ruta: "/educultec/",
  bloques: {
    seo: seo(),
    portada: bloque("Portada", {
      rotulo: texto({ etiqueta: "Rótulo · «El podcast de SAIR…»", max: 42 }),
      titulo: texto({ etiqueta: "Título · «EDUCULTEC · Investigar con…»", max: 48 }),
      entrada: texto({ etiqueta: "Entrada · «Un espacio de conversación…»", max: 272 }),
      boton1: texto({ etiqueta: "Botón 1 · «Ver en YouTube»", max: 24 }),
      boton2: texto({ etiqueta: "Botón 2 · «Todos los episodios →»", max: 31 }),
    }),
    deQueVa: bloque("De qué va", {
      rotulo: texto({ etiqueta: "Rótulo · «De qué va»", max: 19 }),
      titulo: texto({ etiqueta: "Título · «Ir más allá de…»", max: 47 }),
      texto1: texto({ etiqueta: "Texto 1 · «En cada episodio conversamos…»", max: 335 }),
      texto2: texto({ etiqueta: "Texto 2 · «Las tres primeras temporadas…»", max: 244 }),
      etiqueta1: texto({ etiqueta: "Nombre 1 · «Producción»", max: 20 }),
      valor1: texto({ etiqueta: "Valor 1 · «SAIR Consultores»", max: 26 }),
      etiqueta2: texto({ etiqueta: "Nombre 2 · «Conducción»", max: 20 }),
      valor2: texto({ etiqueta: "Valor 2 · «Dra. Ivonne Harvey y…»", max: 58 }),
      etiqueta3: texto({ etiqueta: "Nombre 3 · «Dirección»", max: 19 }),
      valor3: texto({ etiqueta: "Valor 3 · «Saúl Lugo»", max: 19 }),
      etiqueta4: texto({ etiqueta: "Nombre 4 · «En vivo»", max: 17 }),
      valor4: texto({ etiqueta: "Valor 4 · «Jueves, 9:00 a. m.…»", max: 69 }),
      detalle1: texto({ etiqueta: "Detalle 1 · «temporadas»", max: 20 }),
      detalle2: texto({ etiqueta: "Detalle 2 · «episodios»", max: 19 }),
      dato1: texto({ etiqueta: "Dato 1 · «2024»", max: 14 }),
      detalle3: texto({ etiqueta: "Detalle 3 · «primera temporada»", max: 27 }),
      dato2: texto({ etiqueta: "Dato 2 · «Jueves»", max: 16 }),
      detalle4: texto({ etiqueta: "Detalle 4 · «episodio nuevo, en vivo»", max: 33 }),
    }),
    elEpisodioMasReciente: bloque("El episodio más reciente", {
      rotulo: texto({ etiqueta: "Rótulo · «El episodio más reciente»", max: 34 }),
    }),
    todosLosEpisodios: bloque("Todos los episodios", {
      rotulo: texto({ etiqueta: "Rótulo · «Todos los episodios»", max: 29 }),
      titulo: texto({ etiqueta: "Título · «Temporada por temporada.»", max: 34 }),
    }),
    juntoA: bloque("Junto a", {
      rotulo: texto({ etiqueta: "Rótulo · «Junto a»", max: 17 }),
      titulo: texto({ etiqueta: "Título · «Aliados del podcast.»", max: 30 }),
      dato1: texto({ etiqueta: "Dato 1 · «CICSTEP»", max: 17 }),
      detalle1: texto({ etiqueta: "Detalle 1 · «Transmitió también la primera…»", max: 55 }),
      dato2: texto({ etiqueta: "Dato 2 · «Le Sphinx»", max: 19 }),
      detalle2: texto({ etiqueta: "Detalle 2 · «Programa especial sobre IA,…»", max: 45 }),
    }),
    quiereProponerUnInvitado: bloque("¿Quiere proponer un invitado o un tema?", {
      titulo: texto({ etiqueta: "Título · «¿Quiere proponer un invitado…»", max: 55 }),
      texto1: texto({ etiqueta: "Texto 1 · «Escríbanos: EDUCULTEC se construye…»", max: 98 }),
      boton1: texto({ etiqueta: "Botón 1 · «Conversemos»", max: 21 }),
    }),
  },
};
void texto; void textoRico; void imagen; void enlace; void seo;
