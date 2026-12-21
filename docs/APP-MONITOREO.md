# App de monitoreo TI Magallanes: idea técnica

> Documento de trabajo. Solo arquitectura e ideas técnicas; el diseño visual se hace después.
> Nombre de trabajo: **Vigía** (el faro que vigila). Cambiable.

## 1. Qué tiene que resolver

La app es lo que hace posibles las promesas de los planes:

| Plan | Qué promete | Qué exige a la plataforma |
|---|---|---|
| Faro | Inventario, mantención mensual | Agente instalado, inventario de hardware y software, estado al día de la visita |
| Estrecho | Monitoreo remoto (discos, antivirus, actualizaciones, respaldos), informe mensual | Chequeos periódicos (cada 5 a 15 min), alertas en horario hábil, informe automático |
| Cabo de Hornos | Monitoreo **en vivo**, alertas al instante, respuesta crítica 30 min | Conexión permanente (segundos), alertas 24/7 por WhatsApp y push, guardia |
| Convenio Vecino | WhatsApp directo, 1 hora al mes | Solo portal y tickets; el agente es opcional (gancho para subir a Faro) |

Y además le da al cliente algo que **ver**: estado de sus equipos, tickets e informes. Eso vende.

## 2. Piezas del sistema

```
 Equipos del cliente                       Nube TI Magallanes                     Personas
 ┌────────────────────┐   HTTPS/mTLS    ┌──────────────────────────┐
 │ Agente Vigía       │ ───────────────▶│ API de ingesta (Go)      │
 │ Windows/macOS/Linux│ ◀─── comandos ──│ Broker en vivo (NATS/MQTT)│      ┌──────────────────┐
 └────────────────────┘   (WebSocket)   │ Motor de reglas/alertas  │─────▶│ WhatsApp / Push  │
 ┌────────────────────┐                 │ Postgres + TimescaleDB   │      │ Email            │
 │ Sonda de red       │  SNMP/ping ───▶ │ Cola de trabajos (Redis) │      └──────────────────┘
 │ (impresoras, POS,  │                 │ Generador de informes PDF│
 │  expendedoras, WiFi)│                │ Tickets                  │      ┌──────────────────┐
 └────────────────────┘                 └──────────────────────────┘◀────│ Consola técnico  │
 ┌────────────────────┐   MDM APIs            ▲                          │ (web)            │
 │ Celulares empresa  │ ──────────────────────┘                          │ App cliente      │
 └────────────────────┘                                                  │ (celular + web)  │
                                                                         └──────────────────┘
```

### 2.1 Agente de escritorio (Windows primero)

- **Lenguaje: Go.** Un solo binario, sin dependencias, consume poca RAM (menos de 30 MB) y compila para Windows, macOS y Linux desde la misma base.
- Corre como **servicio**: Windows Service, launchd en macOS o systemd en Linux. Se instala con MSI/PKG/DEB.
- **Enrolamiento:** el técnico instala con un token de cliente (`vigia-install.exe --token XXXX`). El agente genera su par de llaves y recibe un certificado propio. Desde ahí se comunica con **mTLS**.
- **Qué mide:**
  - **Hardware:** CPU, RAM, temperatura, uptime, batería (notebooks).
  - **Discos:** espacio libre y **SMART** (salud del disco, sectores reasignados). Es la alerta que más equipos salva.
  - **Seguridad:** estado del antivirus o Defender (WMI `SecurityCenter2`), firewall, BitLocker, usuarios administradores locales.
  - **Actualizaciones:** parches pendientes de Windows Update, días desde el último parche y reinicio pendiente.
  - **Respaldos:** antigüedad del último respaldo. Se lee del log de la herramienta (Veeam Agent, Windows Backup o restic) o de la fecha del último archivo en el destino.
  - **Software:** inventario instalado, licencias, versión de Office.
  - **Eventos críticos:** BSOD, apagados inesperados y errores de disco en el Event Log.
- **Frecuencias:**
  - Latido (heartbeat) cada 60 s.
  - Métricas livianas cada 5 min.
  - Inventario completo 1 vez al día.
- **Modo en vivo (Cabo de Hornos):** conexión persistente WebSocket o MQTT con el broker. Una caída se detecta en menos de 90 s, que son tres latidos perdidos, y una alerta SMART llega en segundos.
- **Acciones remotas:**
  - Solo **scripts firmados** de una biblioteca propia: limpiar temporales, reiniciar la cola de impresión, forzar la actualización del antivirus, reiniciar fuera de horario.
  - Nunca comandos arbitrarios sin firma.
  - Todo queda en un log de auditoría.
- **Acceso remoto:** integrar **MeshCentral** (Apache 2.0, autoalojado) en vez de construirlo. El agente Vigía lo instala y lo vincula.
- **Autoactualización:** binarios firmados (certificado de firma de código de Windows), descarga verificada por hash y despliegue gradual del 10 % al 100 % de los equipos.

### 2.2 Sonda de red (equipos que no aceptan agente)

Impresoras, routers, WiFi, POS, expendedoras y cámaras no aceptan un agente instalado. La solución:
- **Un equipo por local actúa de sonda.** Puede ser un PC del cliente con el agente en modo sonda, o una Raspberry Pi propia en comodato a unos $60.000. Ese equipo escanea la red local.
- **Impresoras:** SNMP con la Printer MIB (RFC 3805) para leer niveles de tóner, contador de páginas y atascos. Con esto se puede avisar "le queda 10 % de tóner" **antes** de que se acabe.
- **Router, switch, WiFi:** ping, SNMP y estado de puertos. Se mide la latencia hacia internet para detectar caídas del proveedor.
- **POS y expendedoras:** ping y puerto abierto como mínimo. Si exponen telemetría (MDB/DEX en expendedoras, API del fabricante), se integra caso a caso como "equipo especial".

### 2.3 Celulares

Aquí hay un límite real del sistema operativo: **una app normal no puede monitorear a fondo un celular.** iOS lo prohíbe y Android lo limita mucho. El camino profesional es el **MDM** (administración de dispositivos móviles):

- **Android:**
  - Con la **Android Management API** de Google (gratuita, Android Enterprise) se puede ver la versión del SO y los parches, el cifrado, las apps, la batería y el almacenamiento.
  - También se pueden aplicar políticas: bloqueo y borrado remoto si se pierde, y apps obligatorias.
  - Se enrola con un código QR al configurar el equipo.
- **iOS:**
  - Se necesita **Apple Business Manager**, que es gratis para empresas con RUT/DUNS, junto con un servidor MDM.
  - Para partir: un MDM comercial con API (Jamf, Kandji, Mosyle) o el open source **NanoMDM**.
  - Entrega versión, cifrado, apps gestionadas, ubicación en modo perdido y borrado remoto.
- **App Vigía en el celular:** es un **acompañante**, no el monitor. Muestra el estado y permite abrir un ticket con foto. En Android, si se autoriza, reporta la batería y el almacenamiento.

Esto calza con el plan: "hasta 10 celulares" en Estrecho significa celulares enrolados en el MDM.

### 2.4 Backend (nube)

- **API de ingesta en Go.** Recibe métricas por lotes comprimidos y las valida contra el certificado del agente.
- **Postgres + TimescaleDB:**
  - Las métricas se guardan como series de tiempo, con compresión y retención automática: 90 días en detalle y 2 años agregadas.
  - El inventario, los clientes y los tickets van en tablas normales.
- **Broker en vivo: NATS o MQTT (EMQX/Mosquitto).** Mantiene miles de conexiones abiertas con poco costo y es lo que habilita el "en vivo".
- **Motor de reglas:** reglas declarativas por plan y por cliente, por ejemplo:
  ```yaml
  - id: disco-smart-falla
    cuando: smart.status != "OK"
    severidad: critica
    planes: [estrecho, cabo]
    canal: { estrecho: horario_habil, cabo: inmediato }
  - id: disco-lleno
    cuando: disk.free_pct < 10 durante 30m
    severidad: alta
  - id: sin-respaldo
    cuando: backup.age_hours > 26
    severidad: alta
  - id: equipo-caido
    cuando: heartbeat.missing > 3
    solo_si: equipo.es_servidor or plan == "cabo"
  ```
  Las alertas se agrupan para no repetirse, se pueden silenciar durante una mantención y escalan si nadie las toma en X minutos.
- **Notificaciones:**
  - **WhatsApp Business Cloud API (Meta):** es el canal que usa el cliente chileno. Requiere plantillas aprobadas, se paga por conversación y es barato.
  - Push con FCM (Android) y APNs (iOS).
  - Email como respaldo.
- **Tickets:** cada alerta crea o actualiza un ticket. El cliente también abre tickets desde la app o por WhatsApp. Se mide el **tiempo de respuesta real** para cumplir y demostrar las 4 h, 2 h, 1 h y 30 min.
- **Informe mensual automático (PDF):** salud de los equipos, parches aplicados, alertas resueltas, discos en riesgo y recomendaciones de compra. Es el entregable que justifica la mensualidad.

### 2.5 Consola del técnico (web)

- Vista de todos los clientes con un semáforo por empresa.
- Cola de alertas y tickets, con SLA en cuenta regresiva.
- Ficha de cada equipo: historial, inventario, scripts y botón de acceso remoto (MeshCentral).
- Agenda de visitas de mantención (1 o 2 por mes según el plan), con checklist en terreno desde el celular.
- **Stack:** Astro o React en el frontend, la misma API, y login con 2FA obligatorio.

### 2.6 App del cliente (celular + computador)

- **Una sola base de código:** **Flutter** (Android, iOS, Windows y macOS) o **React Native + Expo** para el celular, junto a una **PWA** para el computador.
- **Recomendación:** partir con una **PWA**, que es web instalable, funciona en celular y PC, no necesita tiendas y se publica rápido. Después se pasa a Flutter, cuando haga falta push confiable en iOS y presencia en las tiendas.
- **Qué ve el cliente:**
  - Puntaje de salud de su empresa (0 a 100).
  - Lista de equipos con semáforo, sin datos técnicos que asusten.
  - Tickets con su estado, y abrir uno nuevo con foto o audio.
  - Informes mensuales descargables.
  - Próxima visita agendada.
  - Horas usadas y guardadas, para el Convenio Vecino.
- **Usuarios por rol:** dueño (ve todo y paga), encargado (abre tickets) y trabajador (solo pide ayuda).

## 3. Seguridad (no negociable)

Un agente con permisos de administrador en los PCs de clientes es un blanco atractivo. Por eso:
- **Comunicación:** mTLS por equipo y certificados revocables.
- **Comandos:** solo scripts firmados con una llave que vive fuera del servidor (HSM o YubiKey del técnico).
- **Accesos:** 2FA para técnicos, auditoría de todo acceso remoto y aviso al cliente cuando alguien se conecta.
- **Binarios:** firmados (certificado de firma de código de Windows; el EV evita las alertas de SmartScreen).
- **Datos:** cifrado en reposo y respaldo diario de la base fuera del proveedor principal.
- **Ley 21.719 de protección de datos personales:** vigente desde diciembre de 2026. El agente recolecta nombres de usuario, software e IPs, que son datos personales del trabajador. Hace falta:
  - un contrato de encargo de tratamiento con cada cliente,
  - minimizar lo que se recolecta (no leer documentos ni historial de navegación),
  - una política de privacidad publicada en la web.

## 4. ¿Construir o partir con algo existente?

Construir todo desde cero toma meses, y los planes se quieren vender ya. Propuesta:

| Fase | Plazo | Qué | Para qué |
|---|---|---|---|
| **0. Vender ya** | Semana 1–2 | Usar un RMM existente: **Tactical RMM** (autoalojado, gratis; revisar su licencia, que no permite revenderlo como SaaS pero sí usarlo para atender clientes propios) o **Action1** (gratis hasta 200 equipos, parches) junto con **MeshCentral** | Cumplir el monitoreo de Estrecho y Cabo desde el día 1 y aprender qué alertas importan de verdad |
| **1. MVP propio** | Mes 1–3 | Agente Go para Windows (latido, discos/SMART, antivirus, parches, respaldos), API de ingesta, Timescale, reglas básicas, alertas por WhatsApp, consola mínima | Tener la plataforma propia y la marca "Vigía" |
| **2. Lo que ve el cliente** | Mes 3–4 | PWA cliente: salud, tickets, informes PDF automáticos | Diferenciarse: "mira tus equipos desde el celular" |
| **3. Red y especiales** | Mes 4–6 | Sonda SNMP (impresoras con aviso de tóner, router, WiFi), ping a POS y expendedoras | Cubrir lo que nadie más monitorea en Magallanes |
| **4. Celulares** | Mes 5–7 | Android Management API y luego Apple Business Manager con MDM | Cumplir los "celulares incluidos" del plan con control real |
| **5. Escala** | Mes 7+ | macOS y Linux, automatizaciones (autorreparación), app nativa Flutter en las tiendas, portal de pago | Crecer sin contratar al mismo ritmo |

## 5. Costos de referencia (aprox., para presupuestar)

| Ítem | Costo |
|---|---|
| Servidor (VPS 4 vCPU / 8 GB, alcanza para ~500 equipos) | US$ 25–50 / mes |
| Base de datos administrada (opcional) | US$ 15–30 / mes |
| Certificado de firma de código Windows (OV / EV) | US$ 200–500 / año |
| Cuenta Apple Developer | US$ 99 / año |
| Cuenta Google Play | US$ 25 (una vez) |
| WhatsApp Business Cloud API | Por conversación; centavos de dólar |
| Raspberry Pi como sonda (por local, si hace falta) | ≈ $60.000 una vez |

## 6. Decisiones pendientes

1. Nombre definitivo de la app (Vigía, Faro Live, Centinela…).
2. Horario de la guardia para el "en vivo" de Cabo de Hornos: ¿24/7 real o 7:00–23:00 con críticas 24/7?
3. Fase 0: ¿Tactical RMM autoalojado o Action1 en la nube?
4. ¿Quién programa? El MVP (fase 1) es abordable por 1 desarrollador Go más 1 frontend en unos 3 meses.
5. Política de qué datos **no** se recolectan, para la web y los contratos.
