/**
 * Esquema del contenido editable del sitio de SAIR Consultores (Modularity · Vitrina).
 * Cada página vive en src/contenido/paginas/; las generó html-a-vitrina (marcar-auto +
 * convertir) desde las páginas estáticas, y se pueden ajustar a mano.
 * Solo TypeScript «borrable» (sin enum): lo cargan con Node los comandos del paquete.
 */
import { definirContenido } from '16bc-plataforma/contenido/esquema';
import sitio from './paginas/sitio.ts';
import inicio from './paginas/inicio.ts';
import nosotros from './paginas/nosotros.ts';
import educultec from './paginas/educultec.ts';
import servicios from './paginas/servicios.ts';
import servicioCursosVirtuales from './paginas/servicioCursosVirtuales.ts';
import servicioDisenoInstruccional from './paginas/servicioDisenoInstruccional.ts';
import servicioPlataformasDeAprendizaje from './paginas/servicioPlataformasDeAprendizaje.ts';
import servicioFormacionDocente from './paginas/servicioFormacionDocente.ts';
import servicioConsultoria from './paginas/servicioConsultoria.ts';
import servicioInvestigacion from './paginas/servicioInvestigacion.ts';
import { listaTemporadas, listaEpisodios } from './paginas/listas.ts';

export default definirContenido({
  version: 1,
  paginas: {
    sitio,
    inicio,
    nosotros,
    servicios,
    servicioCursosVirtuales,
    servicioDisenoInstruccional,
    servicioPlataformasDeAprendizaje,
    servicioFormacionDocente,
    servicioConsultoria,
    servicioInvestigacion,
    educultec: { ...educultec, bloques: { ...educultec.bloques, temporadas: listaTemporadas, episodios: listaEpisodios } },
  },
});
