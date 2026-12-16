/*
 * EDUCULTEC: lo que antes era public/assets/data/educultec.json, en dos listas
 * editables (una lista no puede tener otra adentro): las temporadas y los
 * episodios, cada episodio con el número de su temporada. /assets/data/educultec.json
 * se arma desde aquí (src/pages/assets/data/educultec.json.ts) con la MISMA forma,
 * así que assets/js/educultec.js no cambia.
 */
import { bloque, texto, enlace, lista } from '16bc-plataforma/contenido/esquema';

export const listaTemporadas = bloque('Temporadas', {
  items: lista({ min: 1, max: 40, etiquetaItem: 'Temporada', prefijo: 'tm' }, {
    numero: texto({ etiqueta: 'Número', min: 1, max: 2 }),
    lema: texto({ etiqueta: 'Lema', max: 90 }),
    lista: enlace({ etiqueta: 'Lista de reproducción en YouTube', tipo: 'url', opcional: true }),
    nota: texto({ etiqueta: 'Nota', max: 200, opcional: true }),
  }),
});

export const listaEpisodios = bloque('Episodios', {
  items: lista({ min: 1, max: 400, etiquetaItem: 'Episodio', prefijo: 'ep' }, {
    temporada: texto({ etiqueta: 'Temporada (número)', min: 1, max: 2 }),
    numero: texto({ etiqueta: 'Número de episodio', min: 1, max: 3 }),
    fecha: texto({ etiqueta: 'Fecha', min: 10, max: 10, ayuda: 'AAAA-MM-DD.' }),
    invitado: texto({ etiqueta: 'Invitado o invitada', max: 90, opcional: true }),
    titulo: texto({ etiqueta: 'Título (si no hay invitado)', max: 120, opcional: true }),
    especial: texto({ etiqueta: 'Especial', max: 2, opcional: true, ayuda: 'Escribe «sí» si es un episodio especial; si no, déjalo vacío.' }),
    video: texto({ etiqueta: 'Código del video', max: 20, opcional: true, ayuda: 'Lo que va después de watch?v= en YouTube.' }),
  }),
});
