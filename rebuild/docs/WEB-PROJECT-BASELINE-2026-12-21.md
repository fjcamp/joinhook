# JoinHook.cl — base consolidada del sitio institucional

**Fecha de consolidación:** 2026-12-21  
**Repositorio:** `fjcamp/joinhook` (público; código y documentación publicable)  
**Rama de trabajo:** `rebuild/angular-nestjs-cloud-first`  
**Estado:** BASE DOCUMENTAL CONSOLIDADA / FUNDACIÓN DE CÓDIGO EXISTENTE / BUILD Y DESPLIEGUE NO VERIFICADOS

Este documento reúne el alcance vigente del sitio institucional y sirve como punto de partida para continuar su reconstrucción. No acredita una publicación, funcionamiento productivo ni aprobación legal de los contenidos.

## Actualización operativa y UX — 2026-12-21

Esta sección tiene prioridad sobre referencias anteriores que describan WordPress/Divi como plataforma final o utilicen paletas cromáticas antiguas.

- **Web pública actual:** el usuario informa que joinhook.cl continúa arriba temporalmente con WordPress + Divi. Se mantendrá así hasta que la nueva versión esté construida, probada y aprobada. No eliminar ni modificar esa web antes del relevo.
- **Hosting:** el usuario informa que ya eliminó la aplicación/estructura Node anterior del hosting. Este dato es una declaración del usuario, no una inspección independiente. No se presume que exista hoy una aplicación Node operativa en cPanel.
- **Nueva construcción:** el trabajo se realizará por detrás, con Node.js como runtime y la línea técnica Angular + NestJS + TypeScript, arquitectura hexagonal y PostgreSQL como objetivo sujeto a diseño y validación.
- **Repositorios:** el código histórico y la fundación anterior están preservados en GitHub. No se debe asumir que “no hay nada en repositorios”: la rama `rebuild/angular-nestjs-cloud-first` contiene una fundación Angular + NestJS no compilada. Debe auditarse frente a la nueva dirección UX antes de reutilizarse o reescribirse.
- **Rama y legado:** `main` conserva el legado Next.js; la reconstrucción está aislada en `rebuild/angular-nestjs-cloud-first`. No sobrescribir `main` ni eliminar historia.
- **Dirección visual vigente:** paleta mate azul marino `#19334A`, naranja arrayán `#B96843`, verde bosque `#496653`, verde salvia `#91A88F`, calipso `#78B9C8`, marfil `#F5F2EA`, carbón `#26343B` y arena corteza `#D9C9B8`. Ver `VISUAL-IDENTITY.md`.
- **Experiencia de usuario:** priorizar fotografía protagonista, títulos directos, párrafos cortos por imagen, tarjetas consistentes, CTA claros y profundización progresiva. La sección “Encuentra tu camino para avanzar” se define como carrusel horizontal izquierda/derecha; otras secciones decidirán entre carrusel y cuadrícula fija según el contenido. Ver `UX-INTERACTION-DIRECTION-2026-12-21.md`.
- **Ánrrua:** queda para una fase posterior, después de consolidar el sitio institucional JoinHook. Mantener proyectos, datos y decisiones separados.

Estado actual de la reconstrucción: documentos y código fuente están en GitHub; no hay build, QA funcional ni despliegue acreditado. La publicación WordPress/Divi temporal se mantiene mientras la nueva versión se desarrolla de forma aislada.

## 1. Fuente de verdad y límites de repositorio

- El código del nuevo sitio se mantiene en la carpeta `rebuild/` de esta rama.
- La rama `main` conserva el sitio Next.js histórico. No sobrescribirla ni usarla como base de la nueva construcción.
- La rama `rebuild/angular-nestjs-cloud-first` es la línea de reconstrucción Angular + NestJS.
- El contenido de páginas está en `rebuild/apps/web/src/app/content/site-pages.ts`.
- La Home está en `rebuild/apps/web/src/app/pages/home/home-page.component.html` y sus estilos en el archivo CSS homónimo.
- La navegación global y el footer están en `rebuild/apps/web/src/app/app.component.html`.
- La identidad visual web está especificada en `rebuild/docs/VISUAL-IDENTITY.md` y sus tokens globales en `rebuild/apps/web/src/styles.css`.

Este repositorio es público. No incorporar aquí expedientes de clientes, datos comerciales internos, contratos, información financiera, datos personales no destinados a publicación, credenciales, secretos, archivos .env reales, registros de hosting ni documentación privada de JoinHook OS. Los valores de configuración deben seguir siendo ficticios en los ejemplos.

## 2. Objetivo del sitio

Explicar rápidamente qué hace JoinHook, a quién acompaña y cómo iniciar una conversación pertinente. La web debe ayudar a propietarios y gestores de terrenos con potencial turístico, negocios turísticos y proyectos en desarrollo a comprender sus necesidades y encontrar una ruta de trabajo.

**Mensaje rector:**  
“Del potencial turístico a un proyecto con dirección.”

**Propuesta explicativa:**  
“Acompañamos a propietarios, gestores y negocios turísticos a evaluar oportunidades, ordenar decisiones y desarrollar proyectos con una ruta de trabajo clara.”

**CTA principal:**  
“Cuéntanos sobre tu proyecto”.

**Accesos por necesidad:**
- “Evaluar el potencial de mi terreno”.
- “Ordenar mi negocio turístico”.
- “Revisar mi proyecto”.

El sitio no debe convertirse en una Home interminable. La portada orienta y distribuye el contenido hacia páginas de detalle.

## 3. Públicos y recorridos

### Público prioritario 1 — Propietarios y gestores de terrenos
Personas que quieren explorar el potencial turístico de un terreno, comprender qué condiciones deben revisar, identificar brechas y ordenar próximos pasos antes de comprometer inversiones.

### Público prioritario 2 — Negocios y establecimientos turísticos
Alojamientos, restaurantes, operadores y servicios turísticos que necesitan ordenar procesos, mejorar la operación, revisar la experiencia del visitante o priorizar oportunidades.

### Público complementario — Proyectos turísticos en desarrollo
Iniciativas que todavía requieren estructura, evaluación o una hoja de ruta.

La Home ofrece dos recorridos principales —terreno y negocio turístico— y un acceso complementario para proyectos en desarrollo.

## 4. Navegación principal

1. Inicio
2. Servicios
3. Cómo trabajamos
4. Proyectos
5. Conocimiento
6. Nosotros
7. Colaboraciones
8. CTA destacado: “Cuéntanos tu proyecto”

El footer incorpora enlaces a Servicios, Cómo trabajamos, Conocimiento, Colaboraciones, Privacidad y los dos recorridos de contacto.

## 5. Mapa de páginas y rutas de la fundación

Las siguientes rutas corresponden a la estructura versionada en Angular. Son rutas de la nueva construcción; antes de publicar se debe contrastarlas con cualquier URL antigua que siga indexada y definir redirecciones cuando corresponda.

| Página | Ruta |
|---|---|
| Inicio | `/` |
| Servicios | `/servicios` |
| Terrenos con potencial turístico | `/servicios/terrenos-potencial-turistico` |
| Diagnóstico y planificación | `/servicios/diagnostico-planificacion` |
| Desarrollo de proyectos | `/servicios/desarrollo-proyectos` |
| Gestión y operación | `/servicios/gestion-operacion` |
| Comercialización y sistemas | `/servicios/comercializacion-sistemas` |
| Negocios turísticos | `/servicios/negocios-turisticos` |
| Cómo trabajamos | `/como-trabajamos` |
| Proyectos | `/proyectos` |
| Conocimiento | `/conocimiento` |
| Blog | `/blog` |
| Actualidad | `/actualidad` |
| Nosotros | `/nosotros` |
| Colaboraciones | `/colaboraciones` |
| Modelos de colaboración | `/modelos-colaboracion` |
| Formulario de clientes | `/formulario-clientes` |
| Formulario de colaboradores | `/formulario-colaboradores` |
| Contacto | `/contacto` |
| Privacidad | `/privacidad` |
| No encontrada | `/**` (fallback 404) |

El mapa de rutas de Angular se implementa en `rebuild/apps/web/src/app/app.routes.ts`. El sitemap resumido se conserva en `rebuild/docs/SITE-MAP.md`.

## 6. Estructura de la Home

1. **Hero:** mensaje rector, explicación breve, CTA principal y enlace al método.
2. **Dos públicos:** terreno con potencial turístico y negocio turístico en funcionamiento.
3. **Servicios:** diagnóstico y planificación; desarrollo de proyectos; gestión y operación; comercialización y sistemas (esta última línea permanece sujeta a validación de alcance y capacidades).
4. **Método JoinHook:** Escuchamos → Observamos → Ordenamos → Diseñamos → Conectamos → Impulsamos.
5. **Criterio de confianza:** evidencia antes que promoción; publicar solo trabajos autorizados y demostrables.
6. **Conocimiento:** acceso a Blog y Actualidad.
7. **Cierre:** CTA “Cuéntanos sobre tu proyecto”.

La portada debe transmitir turismo, hospitalidad, territorio, gestión y experiencia desde el primer pantallazo. Evitar un hero puramente conceptual que no explique el ámbito de trabajo.

## 7. Alcance general de los servicios

- **Diagnóstico y planificación:** levantar antecedentes, identificar brechas, ordenar prioridades y trazar próximos pasos.
- **Desarrollo de proyectos:** estructurar conceptos, componentes, requerimientos, etapas y coordinación.
- **Gestión y operación:** revisar procesos, responsabilidades, experiencia e información.
- **Comercialización y sistemas:** evaluar canales y herramientas en función de la operación. No anunciar capacidades, integraciones o automatizaciones antes de implementarlas y verificarlas.

El alcance concreto, los entregables, supuestos, responsabilidades, plazos y participación de terceros se acuerdan según cada proyecto.

## 8. Voz, conversión y contenido

**Tono:** profesional, claro, humano, directo y comprensible. Usar verbos concretos: diagnosticar, planificar, organizar, gestionar, acompañar y desarrollar. Evitar grandilocuencia y promesas.

**Criterios CRO:**
- Una propuesta principal y un CTA reconocible por página.
- Orientar a cada visitante por su necesidad.
- Formularios breves, con campos explicados y etiquetas visibles.
- Páginas de servicio que respondan: problema, público, alcance, entregables posibles, proceso, dependencias y siguiente paso.
- Medir clics CTA y formularios completados correctamente, no solo visitas.
- Enlazar contenidos sociales a la página que resuelve el problema anunciado y usar UTM de forma consistente cuando se active analítica.

**Contenido editorial:**
- Blog: guías evergreen, prácticas y basadas en fuentes.
- Actualidad: actividades y avances propios que puedan documentarse y verificarse.
- Proyectos: casos con alcance y resultados demostrables y autorización de publicación.
- Colaboraciones: invitación a explorar capacidades; no afirmar que existe una red o alianza formal sin acuerdo.
- Newsletter: mantenerla desactivada hasta disponer de herramienta, propósito, consentimiento y capacidad editorial sostenible.

## 9. Límites de publicación

No presentar JoinHook como agencia de viajes, marketplace de reservas ni organismo certificador. No garantizar rentabilidad, permisos, patentes, regularizaciones, certificaciones ni resultados comerciales. No publicar clientes, testimonios, alianzas, proyectos, cifras o resultados sin evidencia y autorización.

- **Comercialización y sistemas:** línea condicional, no debe presentarse como capacidad operativa consolidada sin validar alcance.
- **Proyectos:** sin casos públicos inventados; mantener una presentación del método hasta contar con casos autorizados.
- **Nosotros:** validar antes de publicar biografía, formación, cargos, fechas y credenciales.
- **Contacto:** correo, teléfono, WhatsApp, horarios y cobertura solo cuando estén confirmados.
- **Colaboradores:** el envío de interés no crea contrato, exclusividad ni condición de socio/proveedor aprobado.
- **Privacidad y formularios:** completar revisión legal y técnica antes de recibir datos reales. El formulario inicial no debe pedir RUT, escrituras, datos bancarios, títulos, planos privados ni documentos sensibles. El consentimiento de marketing, cuando exista, debe ser opcional y separado de la solicitud de contacto.

## 10. Dirección visual para el sitio

La dirección seleccionada para esta reconstrucción es editorial, profesional, territorial y contemporánea, con paleta azul marino, azul pizarra, terracota/cobre, marfil y piedra. Las familias tipográficas de trabajo son Lora e Inter.

Los valores exactos, roles, reglas y estado de los tokens se especifican en `rebuild/docs/VISUAL-IDENTITY.md`.

La dirección UX visual, la estructura de tarjetas con fotografía + título + párrafo breve, los criterios de imagen por página y las reglas de origen/licencia se desarrollan en [`rebuild/docs/UX-IMAGE-LED-DESIGN-STRATEGY-2026-12-21.md`](./UX-IMAGE-LED-DESIGN-STRATEGY-2026-12-21.md). Esta estrategia está diseñada y documentada; aún no está implementada ni validada visualmente.

Esta especificación respalda la dirección visual del sitio institucional. No declara terminado un Brand Kit corporativo completo ni sustituye la aprobación de logotipo, versiones de marca, iconografía y aplicaciones que aún deban revisarse.

## 11. Recursos visuales de referencia

Los diseños originales continúan en Canva y se referencian desde aquí; el repositorio conserva los textos, la estructura y los criterios necesarios para reconstruir el sitio.

- **JoinHook — Simulación del sitio web 2026** (24 páginas; design ID `DAHbZoSAYLM`): https://www.canva.com/d/b3hVywEDmMKe4x2
- **Página de inicio web de JoinHook** (design ID `DAHbaSVgQwQ`): https://www.canva.com/d/0SzTvmfikLY5dSg
- **JoinHook — Manual de contenido para cargar la web** (design ID `DAHbZphW-tA`): https://www.canva.com/d/J1wKBhSAQZf4LHF

Los enlaces son referencias a los diseños de Canva, no copias exportadas dentro de GitHub. Fotografías finales, logotipo vectorial y otros activos licenciados deben descargarse/exportarse y registrarse en el repositorio antes de depender de ellos para producción.

## 12. Arquitectura técnica de la nueva construcción

- Frontend: Angular 22.
- Backend: NestJS 12 con TypeScript.
- Organización backend: arquitectura hexagonal (Ports and Adapters).
- Persistencia objetivo: PostgreSQL.
- Runtime previsto: Node.js 24.15+ compatible con las dependencias seleccionadas.
- La API usa el prefijo inicial `/api/v1`.

La fundación actual todavía no tiene conexión PostgreSQL, modelo persistente, migraciones ni ORM elegido. No afirmar que hay CRM, formularios conectados, correo transaccional, integraciones o automatizaciones operativas.

## 13. Estado técnico conocido al consolidar

| Elemento | Estado |
|---|---|
| Rama aislada de reconstrucción | Existe y contiene la fundación Angular + NestJS |
| Home y navegación | Código fuente incorporado; revisión visual pendiente |
| Páginas editoriales | Contenido inicial versionado en `site-pages.ts` |
| Paleta y tipografías | Tokens globales alineados a esta especificación |
| Recursos fotográficos finales | Pendientes de incorporar y registrar |
| Formulario de clientes | Vista/recorrido inicial; no envía ni persiste datos |
| Formulario de colaboradores | Pendiente de implementar como formulario funcional |
| API de captación | No implementada |
| PostgreSQL | Objetivo; conexión no probada ni integrada |
| SEO técnico completo | Pendiente de completar y verificar |
| Tests automatizados | Pendientes |
| Instalación reproducible / lockfile | Pendiente |
| Build Angular y NestJS | No ejecutado |
| Staging | No desplegado |
| Producción y cPanel | Sin cambios realizados en esta tarea |

Seguir las condiciones de `rebuild/docs/BUILD-GATE.md`: no ejecutar instalación, compilación ni despliegue hasta completar los prerrequisitos de esa puerta. La presencia de código en GitHub no equivale a compilación o funcionamiento.

## 14. Regla de control

**NO EVIDENCE = NO CLAIM.** Distinguir siempre entre DISEÑADO, IMPLEMENTADO, VERIFICADO, BETA y PRODUCCIÓN. No declarar una función como operativa sin evidencia de pruebas.

---
**Documento de consolidación:** 2026-12-21.  
**Siguiente etapa:** terminar el diseño visual y revisar el contenido de cada ruta; después completar la fundación funcional antes de abrir la fase de instalación y build.
