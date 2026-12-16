/* Datos generales: lo que se repite en todas las páginas (el pie). */
import { bloque, texto } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: 'Datos generales',
  bloques: {
    pie: bloque('Pie (todas las páginas)', {
      texto1: texto({ etiqueta: 'Pie: descripción de SAIR', max: 188 }),
    }),
  },
};
