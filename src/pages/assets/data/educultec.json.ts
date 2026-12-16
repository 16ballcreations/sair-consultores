/**
 * /assets/data/educultec.json — los episodios que pinta assets/js/educultec.js,
 * armados desde el contenido editable (página «EDUCULTEC», bloques «temporadas» y
 * «episodios») con la MISMA forma que tenía el archivo estático: las temporadas,
 * cada una con sus episodios en el orden de la lista.
 */
import type { APIRoute } from 'astro';
import { contenido } from '16bc-plataforma/contenido';

export const prerender = false;

/* El mismo texto que tenía el archivo estático (se conserva para que el JSON sea idéntico). */
const LEEME = "Episodios de EDUCULTEC, por temporada. Para agregar uno nuevo, añade un objeto al final de 'episodios' de la temporada en curso (video = el código que va después de watch?v= en YouTube). Fuente: canal de YouTube de SAIR Consultores, revisado el 6 de noviembre de 2026.";

export const GET: APIRoute = async (ctx) => {
  const leer = (b: string) => contenido(ctx as never, 'educultec' as never, b as never) as Promise<any>;
  const [{ items: temporadas }, { items: episodios }] = await Promise.all([leer('temporadas'), leer('episodios')]);
  const datos = {
    _leeme: LEEME,
    temporadas: temporadas.map((t: any) => ({
      numero: Number(t.numero),
      lema: t.lema,
      lista: t.lista.valor ? t.lista.href ?? t.lista.valor : '',
      nota: t.nota,
      episodios: episodios
        .filter((e: any) => String(e.temporada).trim() === String(t.numero).trim())
        .map((e: any) => ({
          numero: Number(e.numero),
          fecha: e.fecha,
          invitado: e.invitado,
          titulo: e.titulo,
          especial: /^s[ií]$/i.test(String(e.especial).trim()),
          video: e.video,
        })),
    })),
  };
  return new Response(JSON.stringify(datos, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
