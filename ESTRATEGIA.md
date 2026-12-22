# TI Magallanes · Marca, planes e Instagram

Documento de trabajo, diciembre 2026. Las gráficas están en `instagram/out/` y se regeneran con `node instagram/src/render.cjs` después de editar `instagram/src/config.json` (precios, nombres, handle).

---

## 1. Veredicto sobre la marca

**El logo sirve. El sistema que lo acompañaba no.**

- **Isotipo (computador CRT neón)**: memorable y distinto de la competencia, que casi toda usa azul corporativo y fotos de stock. Se mantiene.
- **Riesgo**: el CRT es un computador "antiguo" y el estilo neón puede leerse como "gamer" o tienda de reparación. Un dueño de empresa de 45 años busca **confianza y orden**. Por eso el sistema nuevo:
  - usa el neón como **campos de color planos** (magenta, cian) y no como brillos sobre negro;
  - cambia la tipografía de titulares a **Unbounded** (moderna, ancha, tecnológica) y el texto a **Inter** (máxima legibilidad en celular);
  - deja **Courier Prime solo para la firma** "TI MAGALLANES", que es la del logo;
  - suma un fondo claro **Hielo** (#EFFCFF) para piezas educativas, que necesitan aire;
  - incorpora **ilustraciones propias de Magallanes** (faro, Estrecho, Cabo de Hornos, cordillera, mar) para que la marca sea local y no se parezca a ninguna otra.
- **Pendiente técnico**: el logo hecho por Gemini es una imagen (JPG). Para imprenta, letreros y web conviene **vectorizarlo** (SVG/AI). Además, un logo generado por IA puede tener problemas para inscribirse como marca en INAPI: si piensan registrar la marca, un diseñador debería redibujarlo a mano sobre esta misma idea.

### Paleta

| Rol | Color | Uso |
|---|---|---|
| Negro | `#050507` | Fondo principal, texto sobre claros |
| Magenta | `#FF0099` | Ventas, plan destacado, Convenio Vecino |
| Cian | `#00E5FF` | Educativo, datos, confianza |
| Hielo | `#EFFCFF` | Fondo claro para checklists y tips |
| Blanco | `#FFFFFF` | Texto sobre oscuros, tarjetas |

Reglas: un color de campo por lámina, texto siempre negro sobre magenta o cian, blanco sobre negro. Nada de degradados morados ni brillos neón sobre texto.

### Tipografía
- **Unbounded 800**: titulares, precios, nombres de planes.
- **Inter 500/700**: textos, listas, botones.
- **Courier Prime 700**: solo la firma "TI MAGALLANES".

---

## 2. Qué hace la competencia en Chile

Revisé 7 proveedores que publican planes. Ninguno menciona Punta Arenas ni Magallanes: **el espacio local está libre**.

| Empresa | Planes | Precio | Lo mejor que hacen |
|---|---|---|---|
| [IT Projects](https://www.it-projects.cl/) | Micro, Esencial, Proactivo, Estratégico 360 | 3,3 / 6,5 / 10,9 / 16,9 UF + IVA | Selector "¿cuántas personas trabajan con computador?", SLA en barras, "condiciones sin letra chica" |
| [Tecnopulse](https://empresas.tecnopulse.cl/soporte-ti/) | PYME, Básico, Medio, Avanzado | 1,2 / 2,5 / 4,5 / 8 UF + IVA | El tamaño (n° de equipos) es el titular de cada plan |
| [Crea TI](https://crea-ti.com/servicios/soporte-outsourcing-informatico-chile) | Básico, Profesional, Enterprise | 5 / 12 / 25 UF | La tabla comparativa más clara; sin permanencia |
| [MG Technologies](https://www.mgtech.cl/outsourcing-ti/) | Desde 3 UF + IVA | Hora 1,5–1,6 UF | Tabla SLA por prioridad; "técnico interno vs outsourcing" |
| [Kombi](https://kombi.cl/soporte-ti/) | TI Start, TI Negocio, TI Pro | $29.990 / $49.990 / $89.990 IVA incl. | El más visual: mockups de solicitudes e informe, WhatsApp prellenado |
| [Data Soporte](https://datasoporte.cl/cuanto-cuesta-soporte-informatico-chile-2026/) | Emprendedor → Proyectos | $79.900 a $239.000 + IVA | Calculadora en vivo por número de equipos |
| [Nightecs](https://nightecs.cl/mantenimiento-informatico-empresas/) | Sin precios | — | (ejemplo de lo que no hay que hacer) |

Referencia de mercado: **0,6 a 1,2 UF por equipo al mes** con soporte remoto y en terreno; hora técnica suelta entre 1,0 y 1,6 UF.

**Ideas que adoptamos**: precio publicado en UF y "+ IVA" siempre visible; el tamaño como titular del plan; plan central marcado "el más elegido"; mockups del servicio (chat, informe, calendario); diagnóstico inicial sin costo como primer paso; palabra clave para DM ("PLAN", "DIAGNÓSTICO"); calculadora por número de equipos en la web (Astro).

**Lo que nadie tiene y nosotros sí**: identidad local, visitas presenciales reales en Punta Arenas, soporte de **celulares, impresoras y equipos especiales** (expendedoras, POS, cámaras) en el mismo plan.

---

## 3. Planes y precios (propuesta)

UF de referencia: $41.600 (diciembre 2026). Todos los valores son **UF + IVA**, contrato anual, pago mensual, reajuste automático por UF.

Dos líneas de producto:

- **Planes TI Empresas** (desde 5 equipos): contrato anual, pago mensual, **visita de mantención todos los meses** en todos los planes.
- **Convenio Vecino** (1 o 2 equipos): para el negocio de barrio, sin contrato anual.

### Planes TI Empresas

| Plan | Para | UF/mes | ≈ CLP | Incluye |
|---|---|---|---|---|
| **Faro** | 5 a 10 equipos | **4,9** | $204.000 | **1 visita de mantención al mes** · remoto ilimitado (WhatsApp, teléfono, acceso remoto) · respuesta 4 h hábiles · impresoras · inventario de equipos y licencias |
| **Estrecho** ⭐ | 11 a 20 equipos | **9,9** | $412.000 | Todo Faro · **monitoreo remoto** de equipos (discos, antivirus, actualizaciones) · respuesta 2 h hábiles · hasta 10 celulares · respaldos monitoreados · informe mensual |
| **Cabo de Hornos** | 21 a 40 equipos | **18,9** | $786.000 | Todo Estrecho · **2 visitas de mantención al mes** · **monitoreo en vivo** con alertas al instante · respuesta 1 h (críticas 30 min) · redes, WiFi y firewall · respaldos gestionados y probados · hasta 5 equipos especiales |
| **Expedición** | Más de 40 equipos o casos especiales | A medida | — | Sucursales en Natales/Porvenir, turnos, parques de expendedoras, flotas de celulares |

Por qué estos nombres: van de lo más simple a lo más exigente de la navegación en Magallanes (un faro que guía → cruzar el Estrecho → doblar el Cabo de Hornos → la expedición a medida). Son locales, fáciles de recordar y cuentan una historia en la panorámica de Instagram.

Por qué estos precios: con la visita mensual incluida, Faro queda entre 0,49 y 0,98 UF por equipo, Estrecho entre 0,50 y 0,90 y Cabo de Hornos entre 0,47 y 0,90. Es el rango alto del mercado (0,6–1,2 UF), justificado por las visitas presenciales y el monitoreo, que la competencia de Santiago cobra aparte.

**Adicionales**: equipo extra 0,5 UF · celular extra 0,15 UF · equipo especial (expendedora, POS, cámara) 0,3 UF.
**Hora extra sobre el plan**: Faro 0,9 UF · Estrecho 0,8 UF · Cabo de Hornos 0,7 UF.
**Traslados** fuera de Punta Arenas (Natales, Porvenir, Cerro Sombrero): se cotizan aparte.
**Visitas** no acumulables; fuera de horario (L–V 9–18) con recargo de 50 %.

### Convenio Vecino (negocios de barrio)

Reemplaza al antiguo "S.O.S". El nombre le habla directo al almacén, la verdulería, la peluquería, la botillería o el food truck: cercano, de barrio, sin la idea de emergencia.

| | |
|---|---|
| Para | Negocios con **1 o 2 equipos** (computador, celular de pedidos, impresora de boletas, POS) |
| Valor | **1,2 UF + IVA al mes** (≈ $50.000, menos de $1.700 al día) |
| Incluye | **1 hora técnica al mes**, en el local o remota · las horas no usadas se guardan hasta 3 meses · WhatsApp directo con el técnico · prioridad sobre clientes sin convenio |
| Hora adicional | 0,9 UF (sin convenio: 1,5 UF) |
| Contrato | Sin contrato anual, mínimo 3 meses |
| Equipo extra | 0,4 UF c/u, hasta 4 equipos. Desde 5 equipos pasa a Faro |

Lo que lo hace tentador:
- **La cuenta es obvia**: sin convenio una hora cuesta 1,5 UF y hay que esperar; con convenio son 1,2 UF al mes con la hora incluida y prioridad.
- **Nada se pierde**: si un mes no pasa nada, la hora se guarda (hasta 3). Cuando falla el POS un sábado, tiene 3 horas disponibles.
- **Habla de sus equipos**: la impresora de boletas, la máquina de tarjetas, el WiFi del local, el celular de los pedidos, el computador de la facturación electrónica.
- **Sin amarras**: mínimo 3 meses, no un año.

Regla comercial: cuando un Vecino crece a 5 equipos o usa más de 3 horas al mes de forma seguida, se le ofrece Faro y se le abona el último mes de convenio.

> ⚠️ **Todo esto es una propuesta.** Validen costos reales (sueldos, traslados, margen) antes de publicar. Cambiar un precio o nombre en `config.json` actualiza todas las gráficas.

---

## 4. Perfil de Instagram

- **Usuario**: `@ti.magallanes` (alternativas si está tomado: `@timagallanes`, `@ti.magallanes.cl`).
- **Nombre** (campo buscable): `TI Magallanes · Soporte TI empresas`
- **Categoría**: Servicio de informática.
- **Bio** (150 caracteres):

  ```
  Tu área de TI, sin contratar a nadie 🖥️
  PC · celulares · impresoras · expendedoras
  Planes empresas · Convenio Vecino 1,2 UF
  📍 Punta Arenas
  ```
- **Enlace**: WhatsApp con mensaje prellenado (`wa.me/569XXXXXXXX?text=Hola,%20quiero%20cotizar%20un%20plan`) hasta que esté la web.
- **Botones**: "Enviar mensaje" + "Llamar".
- **Foto de perfil**: `instagram/out/perfil/foto-perfil.png`.
- **Destacados** (en este orden): Planes, Vecino, Servicios, Equipos, Tips, Contacto (`h01`…`h06`).
- **Respuestas guardadas en DM**:
  - `PLAN` → "¡Hola! Para recomendarte un plan necesito 3 datos: ¿cuántos computadores tienen?, ¿cuántas impresoras y celulares de empresa?, ¿tienen equipos especiales como expendedoras o POS?"
  - `DIAGNÓSTICO` → "¡Genial! El diagnóstico es sin costo y dura ~1 hora en tu oficina. ¿Qué día te acomoda esta semana?"
  - `VECINO` → "¡Hola, vecino! El convenio es 1,2 UF al mes con tu hora técnica incluida. ¿Qué tipo de negocio tienes y qué equipos usas (computador, POS, impresora de boletas, celular)?"

---

## 5. Estrategia de contenido

**Objetivo de los primeros 60 días**: 20 diagnósticos agendados y 5 planes cerrados.

**Públicos**:
- **Empresas (planes)**: dueños, gerentes y administradores de pymes de 5 o más equipos (oficinas contables, clínicas, colegios, hoteles, transporte, empresas con máquinas expendedoras). Deciden por ahorro, continuidad y confianza.
- **Negocios de barrio (Convenio Vecino)**: almacenes, verdulerías, peluquerías, botillerías, food trucks. Deciden por precio y por tener a alguien de confianza cuando falla el POS o la impresora de boletas.

**Pilares** (mezcla mensual):

| Pilar | % | Objetivo | Piezas |
|---|---|---|---|
| Educa | 40 % | Mostrar que saben y generar guardados | P05, P06, P07, P11 |
| Vende | 30 % | Planes, Convenio Vecino, diagnóstico | P03, P04, P12 |
| Demuestra | 20 % | Cómo se ve el servicio, casos reales | P08, P09 (+ fotos reales de visitas) |
| Cercanía | 10 % | Humor, equipo, Punta Arenas | P10 + historias del equipo |

**Frecuencia**: 3 publicaciones de feed por semana (lun, mié, vie, 12:30 o 19:30) + historias todos los días hábiles.

### Calendario de lanzamiento (4 semanas)

| Semana | Lunes | Miércoles | Viernes |
|---|---|---|---|
| 1 | P01 Lanzamiento | P02 Técnico vs plan | P03 Planes (panorámica) |
| 2 | P05 5 señales | P04 Convenio Vecino | P09 Equipos especiales |
| 3 | P06 Respaldos 3-2-1 | P08 Así se ve tu soporte | P10 Mito del sobrino |
| 4 | P07 Preventiva vs urgencia | P11 Celulares | P12 Diagnóstico sin costo |

**Antes del día 1**: publicar P03, P04 y P01 juntas para que el perfil no se vea vacío (el grid muestra primero la última), o fijar P01, P03 y P04 arriba.

**Historias**: S01 el día del lanzamiento; S02 (encuesta) los lunes; S04 (tip) los miércoles; S03 (Vecino) y S05 (planes) se alternan. Sumar detrás de escena real: visitas, equipos reparados (sin datos del cliente), el equipo.

### Captions

Cada caption: gancho en la primera línea, valor, llamado a la acción con palabra clave, 5–8 hashtags.

**P01 · Lanzamiento**
> Tu área de TI, sin contratar a nadie. 🖥️
> Somos TI Magallanes: mantención y reparación de computadores, celulares, impresoras y equipos especiales (sí, también máquinas expendedoras) para empresas de Punta Arenas.
> Empresas desde 5 equipos: planes con visita de mantención mensual. Negocios de barrio: Convenio Vecino, tu hora técnica por 1,2 UF al mes.
> 👉 Escríbenos «PLAN» por DM y te decimos cuánto costaría para tu empresa.
> #PuntaArenas #Magallanes #SoporteTI #PymesChile #Informática #EmpresasMagallanes

**P02 · Técnico interno vs plan**
> ¿Contratar un técnico o externalizar? Hicimos la cuenta.
> Un técnico con contrato cuesta cerca de $1,1 millones al mes, y cuando se va de vacaciones nadie cubre. Un plan TI te da un equipo completo, con visita de mantención mensual, desde 4,9 UF al mes.
> Guarda este post para tu próxima reunión de presupuesto. 📌
> 👉 «PLAN» por DM.
> #OutsourcingTI #PuntaArenas #CostosEmpresa #Pymes #SoporteTI

**P03 · Planes**
> Elige tu ruta. 🧭
> 🗼 Faro · 5 a 10 equipos · 4,9 UF/mes
> 🚢 Estrecho · 11 a 20 equipos · 9,9 UF/mes · con monitoreo remoto
> 🌊 Cabo de Hornos · 21 a 40 equipos · 18,9 UF/mes · 2 visitas y monitoreo en vivo
> 🧭 Expedición · a medida
> Todos con visita de mantención mensual. Valores + IVA, contrato anual con pago mensual. Desliza para ver qué incluye cada uno.
> 👉 «PLAN» por DM.
> #PlanesTI #PuntaArenas #Magallanes #SoporteTI #EmpresasChile

**P04 · Convenio Vecino**
> ¿Tienes un almacén, una verdulería, una peluquería o un food truck? Esto es para ti. 🏪
> Con el Convenio Vecino tienes tu hora técnica todos los meses por 1,2 UF: la impresora de boletas, el POS, el WiFi del local o el computador de la facturación. Si no la usas, se guarda hasta 3 meses.
> Sin contrato anual. Menos de $1.700 al día.
> 👉 Escribe «VECINO» por DM.
> #NegocioDeBarrio #Almacén #Emprendedores #PuntaArenas #Magallanes #ServicioTécnico

**P05 · 5 señales**
> 5 señales de que tu empresa ya necesita soporte TI. ¿Cuántas marcaste? Cuéntanos en los comentarios 👇
> Si fueron 2 o más, tu empresa ya está pagando por no tener TI: en tiempo, estrés y urgencias.
> 👉 «DIAGNÓSTICO» por DM.
> #TipsTI #Pymes #PuntaArenas #Productividad

**P06 · Respaldos 3-2-1**
> Si mañana se quema tu PC, ¿qué pierdes? 💾
> La regla 3-2-1: 3 copias, 2 medios distintos, 1 fuera de la oficina. Y lo más importante: probar que se pueden restaurar.
> Guárdalo y compártelo con quien lleva la contabilidad. 📌
> #Respaldos #Ciberseguridad #TipsTI #PuntaArenas

**P07 · Preventiva vs urgencia**
> Lo barato sale caro. La mantención preventiva se agenda; la urgencia llega sola, en el peor momento y con un costo sorpresa.
> Todos nuestros planes incluyen una visita de mantención al mes.
> 👉 «PLAN» por DM.
> #MantenciónPreventiva #SoporteTI #Pymes

**P08 · Así se ve tu soporte**
> Así se ve tener soporte TI: respondemos por WhatsApp, resolvemos remoto cuando se puede, vamos a tu oficina cuando hace falta, y cada mes te llega un informe claro. 📊
> (Imágenes de ejemplo.)
> 👉 «PLAN» por DM.
> #SoporteTI #ServicioAlCliente #PuntaArenas

**P09 · Equipos especiales**
> Tu máquina expendedora también tiene soporte. 🥤
> Expendedoras, POS, cámaras y relojes control: si se enchufa, lo mantenemos. Cada hora detenida es venta perdida.
> 👉 Escríbenos por DM.
> #MáquinasExpendedoras #POS #PuntaArenas #ServicioTécnico

**P10 · Mito del sobrino**
> "Mi sobrino sabe de computadores." 😅
> Seguro que sí. Pero tu empresa necesita contrato, respaldos, documentación y factura. Déjalo que disfrute el asado.
> Etiqueta a alguien que tiene un "sobrino que sabe" 👇
> #HumorOficina #Pymes #PuntaArenas #SoporteTI

**P11 · Celulares de empresa**
> El celular de empresa es la puerta más fácil de abrir. 🔒
> 5 ajustes que todo celular corporativo necesita. Guárdalo y revisa los de tu equipo hoy.
> En el plan Estrecho incluimos hasta 10 celulares corporativos.
> #Ciberseguridad #Celulares #TipsTI #PuntaArenas

**P12 · Diagnóstico sin costo**
> El primer paso es gratis: vamos a tu oficina, revisamos equipos, respaldos, red y WiFi, y te entregamos una propuesta con valor en UF. Sin compromiso.
> 👉 «DIAGNÓSTICO» por DM.
> #DiagnósticoTI #PuntaArenas #Pymes #SoporteTI

### Reels para dueños y gerentes

Los archivos están en `instagram/out/reels/`. Son 4 reels en formato 1080×1920, de 20 a 21 segundos, **sin audio**: al subirlos, agrega un audio en tendencia desde Instagram a volumen bajo.

Todos parten con un gancho que le habla directo a quien paga las cuentas (plata, riesgo y tiempo) y cierran con el faro y una palabra clave para escribir por DM. Publica uno por semana, el jueves a las 19:30.

**R1 · "¿Cuánto te cuesta una hora con los computadores caídos?"** (venta, 20 s)

| Tiempo | Pantalla |
|---|---|
| 0–3,4 s | **Gancho** y alerta "SIN CONEXIÓN" parpadeando |
| 3,4–8,2 s | La cuenta: 10 personas paradas × 2 horas = 20 horas de sueldo pagadas sin trabajar |
| 8,2–11,6 s | "Y eso sin contar…": clientes que no atendiste, boletas que no emitiste, correos que no salieron |
| 11,6–14,6 s | "Una sola caída cuesta más que un plan al mes." |
| 14,6–17,6 s | Plan Faro: 4,9 UF al mes con lo que incluye |
| 17,6–20 s | CTA «DIAGNÓSTICO» |

> ¿Hiciste alguna vez la cuenta? 10 personas paradas por 2 horas = 20 horas pagadas sin trabajar 💸 Una caída cuesta más que un plan al mes. Escribe «DIAGNÓSTICO» y revisamos tu oficina sin costo.
> #SoporteTI #PuntaArenas #Pymes

**R2 · "Tu sobrino no es tu área de TI."** (humor y venta, 20 s)

| Tiempo | Pantalla |
|---|---|
| 0–3,2 s | **Gancho** "(aunque sepa mucho de computadores)" |
| 3,2–14,6 s | 3 preguntas: ¿quién te contesta un lunes a las 9? · ¿dónde están tus respaldos? · ¿quién tiene las claves? |
| 14,6–17,4 s | "¿No supiste responder?" → plan Estrecho, 9,9 UF |
| 17,4–20 s | CTA «PLAN» |

> Todos tenemos un sobrino que "sabe de computadores" 😅 Pero tu empresa necesita respuestas a estas 3 preguntas. Escribe «PLAN» y te recomendamos el justo para tus equipos.
> #TI #Empresas #PuntaArenas

**R3 · "Si mañana te roban el notebook, ¿pierdes la empresa?"** (informativo, 21 s)

| Tiempo | Pantalla |
|---|---|
| 0–3,4 s | **Gancho** con un notebook que tiembla |
| 3,4–6,4 s | "Facturas. Clientes. Contratos. Contabilidad." |
| 6,4–13,4 s | La regla 3-2-1: 3 copias, 2 soportes, 1 fuera de la oficina |
| 13,4–18,6 s | "¿Cuándo fue la última vez que probaste tu respaldo?" y "un respaldo que no se prueba no es un respaldo" |
| 18,6–21 s | Guardar y CTA «DIAGNÓSTICO» |

> La pregunta que ningún dueño quiere hacerse 😬 Aplica la regla 3-2-1 y prueba tus respaldos. Guárdalo y escribe «DIAGNÓSTICO»: los revisamos sin costo.
> #Respaldos #Ciberseguridad #Pymes

**R4 · "Tu área de TI completa por menos que un sueldo."** (venta, 21 s)

| Tiempo | Pantalla |
|---|---|
| 0–3,2 s | **Gancho** |
| 3,2–8,4 s | Contratar un informático: sueldo y leyes sociales, vacaciones, una sola persona. "Y si renuncia, empiezas de cero." |
| 8,4–14,4 s | Plan Estrecho: un equipo completo, visita mensual, monitoreo y respuesta en 2 h por 9,9 UF |
| 14,4–18,2 s | "Sin vacaciones. Sin licencias. Sin renuncias." |
| 18,2–21 s | CTA «PLAN» |

> Contratar a un informático o tener un equipo completo por 9,9 UF al mes 🤔 Haz la comparación. Escribe «PLAN» y te la armamos con tus números.
> #OutsourcingTI #Empresas #PuntaArenas

Estos reels son los mejores candidatos para publicidad pagada: R1 y R4 con objetivo "Mensajes".

### Pauta pagada (Meta Ads), desde la semana 2

- **Presupuesto**: $5.000 a $8.000 diarios (~$150.000–$240.000 al mes).
- **Segmentación**: Punta Arenas + 15 km, 28 a 60 años, intereses: propietarios de pequeñas empresas, administración, contabilidad, emprendimiento.
- **Anuncios**: P02 (carrusel) y P12 con objetivo "Mensajes" a WhatsApp/DM. Probar dos versiones del primer slide durante 7 días y quedarse con la de menor costo por conversación.
- **Remarketing**: a quien interactuó con el perfil en 30 días, mostrar P03 (planes).

### Métricas a revisar cada lunes

| Métrica | Meta mes 1 | Meta mes 2 |
|---|---|---|
| Conversaciones nuevas por DM/WhatsApp | 40 | 80 |
| Diagnósticos agendados | 8 | 12 |
| Planes o convenios firmados | 2 | 3 |
| Guardados por post educativo | 15+ | 30+ |
| Costo por conversación (ads) | < $2.500 | < $2.000 |

---

## 6. Pendientes para ustedes

1. Confirmar precios, horas incluidas y tiempos de respuesta que realmente pueden cumplir.
2. Confirmar si ofrecen el **diagnóstico sin costo** (P12 lo promete).
3. Definir qué significa "monitoreo en vivo" en la práctica (herramienta RMM, horario de atención de alertas) antes de venderlo.
4. Usuario de Instagram confirmado: `@ti.magallanes`.
5. Número de WhatsApp para el enlace de la bio.
6. Vectorizar el logo (o redibujarlo si van a registrar la marca).
7. Después: web en Astro sobre la base de Molly Inc, con la calculadora por número de equipos.
