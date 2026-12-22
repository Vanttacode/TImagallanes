// Preguntas frecuentes: las usa la página, el JSON-LD (FAQPage) y llms.txt.
import { cfg, uf } from './site';
const V = cfg.vecino;
const [faro, , hornos] = cfg.planes;
export const FAQ_RAW: [string, string][] = [
  ['¿Qué pasa si algo falla entre una visita y otra?', `Escríbenos. El soporte remoto es ilimitado y respondemos dentro del tiempo de tu plan (4 h, 2 h o 1 h hábil). Si hace falta ir en terreno fuera de la visita mensual, la hora se cobra a la tarifa preferente de tu plan: entre ${uf(hornos.horaExtra)} y ${uf(faro.horaExtra)} UF.`],
  ['¿Por qué los precios están en UF?', 'Porque es como se cotizan los servicios entre empresas en Chile: el valor se mantiene estable en el tiempo sin renegociar cada año. Facturamos el equivalente en pesos al valor de la UF del día de emisión.'],
  ['Tengo 3 o 4 equipos, ¿qué me conviene?', `El ${V.nombre} cubre hasta ${V.equipos} equipos y puedes sumar ${uf(V.equipoAdicional)} UF por equipo hasta ${V.maxEquipos}. Desde ${cfg.planesDesde} equipos te conviene el plan ${faro.nombre}, que trae visita mensual.`],
  ['¿Hay permanencia mínima?', `Los planes TI Empresas son anuales con pago mensual: así podemos planificar visitas y mantención preventiva. El ${V.nombre} no tiene contrato anual, solo un mínimo de 3 meses.`],
  ['¿Qué significa monitoreo “en vivo”?', `En ${hornos.nombre} tus equipos reportan su estado constantemente. Si un disco empieza a fallar, un equipo se apaga o un respaldo no corre, recibimos la alerta al instante y actuamos antes de que te enteres. En Estrecho el monitoreo es remoto y periódico, con revisión diaria.`],
  ['¿Atienden máquinas expendedoras, POS y cámaras?', `Sí. Son “equipos especiales”: ${hornos.nombre} incluye hasta 5, y en cualquier plan puedes sumarlos por ${uf((cfg.extras.find((e) => String(e[0]).startsWith('Equipo especial')) ?? ['', 0.3])[1] as number)} UF cada uno.`],
  ['¿Trabajan fuera de Punta Arenas?', `Sí, con el plan ${cfg.aMedida.nombre}: sucursales en Natales, Porvenir u otras localidades de la región, con visitas y monitoreo a medida.`],
  ['¿Emiten factura?', 'Sí. TI Magallanes es una marca de Molly Inc, empresa registrada en el SII. Todos los planes se facturan mensualmente.'],
];

export const FAQ = FAQ_RAW.map(([q, a]) => ({ q, a }));
