# JoinHook — estrategia UX visual e imágenes editoriales

**Fecha:** 2026-12-21  
**Proyecto:** sitio institucional `joinhook.cl`  
**Rama:** `rebuild/angular-nestjs-cloud-first`  
**Estado:** DISEÑADO / CRITERIO DE DISEÑO PARA LA SIGUIENTE ITERACIÓN — NO IMPLEMENTADO  
**Referencia externa:** https://www.airbnb.cl/europe/stays/rvs

## 1. Decisión de experiencia

JoinHook adoptará una experiencia institucional visual, exploratoria y editorial. La fotografía tendrá un papel principal para captar atención y ayudar a reconocer situaciones, territorios y necesidades. Cada imagen relevante estará acompañada de un título concreto y un párrafo breve que explique qué representa y por qué puede interesarle al visitante.

**Principio rector: la imagen atrae; el título orienta; el párrafo da contexto; el enlace permite profundizar.**

La portada no debe intentar explicar todos los servicios. Debe ayudar a que una persona identifique su situación —un terreno con potencial turístico, un negocio en funcionamiento o un proyecto en desarrollo— y encuentre el recorrido apropiado.

## 2. Lectura de Airbnb como referencia UX

La página de Airbnb sobre casas rodantes en Europa combina:
- una búsqueda reconocible en la parte superior;
- un encabezado que explica el tipo de oferta;
- tarjetas con fotografía protagonista;
- una etiqueta/categoría y ubicación;
- un título identificable;
- una descripción que transmite características y contexto;
- señales de reputación cuando existen datos verificables;
- agrupaciones adicionales por necesidades, como comodidades, familias y mascotas.

Un aprendizaje especialmente útil es que la tarjeta no se limita a mostrar una foto y un nombre: entrega información suficiente para que el usuario entienda la alternativa antes de abrir su detalle. La propia página mezcla categorías de alojamientos singulares —por ejemplo, minicasas, vagones y autobuses adaptados— dentro de la exploración de estancias, lo que hace visible el valor de una buena clasificación editorial.

### Qué se adapta a JoinHook
- fotografía como primer elemento de reconocimiento;
- tarjetas comparables y consistentes;
- títulos claros y párrafos breves;
- categorías que ayuden a explorar;
- navegación sencilla y jerarquía visual;
- información progresiva: síntesis primero y detalle al entrar.

### Qué no se debe copiar
- buscador de destino, fechas y huéspedes, porque JoinHook no ofrece reservas de alojamientos;
- precios, disponibilidad, reseñas, estrellas, favoritos o etiquetas de anfitrión;
- filtros de inventario o lenguaje de marketplace;
- distribución que sugiera que JoinHook vende o reserva propiedades.

La referencia sirve para aprender cómo se presenta y organiza información visual, no para convertir JoinHook en Airbnb. La web institucional debe conducir a una consulta bien orientada, no a una reserva.

## 3. Diferencia entre la fundación actual y la dirección buscada

La fundación Angular actual ya contiene:
- el mensaje principal y el CTA;
- los recorridos para terrenos y negocios turísticos;
- las rutas de servicios y contenidos;
- el método JoinHook de seis etapas;
- los límites editoriales y las reglas de transparencia.

Sin embargo, la Home todavía utiliza una composición abstracta en el hero y gráficos geométricos en las tarjetas de públicos. Las páginas interiores usan un encabezado textual y bloques de contenido sin imágenes. Los estilos de algunos componentes conservan colores antiguos que no están alineados con los tokens globales.

Por tanto, la siguiente iteración no consiste solo en cambiar colores. Consiste en convertir la estructura existente en una interfaz visual apoyada por fotografía real o licenciada, tarjetas editoriales, jerarquías más claras y contenido breve asociado a cada imagen.

## 4. Estructura estándar de cada bloque visual

Cada tarjeta editorial o bloque visual con imagen tendrá estos elementos, cuando corresponda:

1. **Fotografía:** muestra el contexto concreto de la sección. Debe aportar información, no ser decoración.
2. **Categoría o etiqueta:** identifica el tema en pocas palabras, por ejemplo, “TERRENOS Y ESPACIOS”.
3. **Título:** expresa la necesidad o el beneficio que la persona puede explorar.
4. **Párrafo breve:** de referencia, entre 20 y 40 palabras. Explica qué se observa, qué puede revisar el visitante o qué encontrará al entrar.
5. **Acción:** enlace claro a una página específica. No usar “Ver más” si se puede nombrar el destino.
6. **Texto alternativo:** describe la información relevante de la imagen para tecnologías de asistencia. No debe duplicar mecánicamente el título.

En páginas de detalle, la imagen principal puede acompañarse de una introducción algo más extensa. No repetir el mismo párrafo de la tarjeta: la página debe profundizar con información nueva.

### Ficha editorial y técnica de cada imagen

Antes de incorporar un archivo al sitio, registrar:
- identificador y nombre de archivo;
- página y sección donde se utilizará;
- tema, sujeto y contexto representado;
- título editorial y párrafo asociado;
- texto alternativo;
- autor o fotógrafo, fuente, URL de origen y fecha de obtención;
- licencia, autorización y condiciones de uso;
- orientación, proporción, recorte y punto focal;
- fecha de revisión y estado: pendiente, autorizado, optimizado o publicado.

No depender de una imagen sin conocer su origen y condiciones de uso. Preferir fotografía propia o material con licencia verificable. No usar imágenes de clientes, terrenos, instalaciones, trabajadores o colaboradores de manera que sugieran una relación real sin autorización.

## 5. Dirección visual de la Home

La Home debe funcionar como una portada de descubrimiento con una secuencia breve:

### 5.1 Hero — explicar y captar atención

**Objetivo:** en el primer pantallazo la persona debe comprender qué hace JoinHook y reconocer el ámbito de trabajo.

- Mantener el mensaje rector: “Del potencial turístico a un proyecto con dirección”.
- Mantener la propuesta explicativa en un párrafo breve.
- Incorporar una fotografía territorial u operativa de alta calidad que conecte turismo, hospitalidad y desarrollo de proyectos.
- La fotografía puede ocupar aproximadamente la mitad del bloque visual en escritorio y adaptarse a una composición vertical en móvil.
- Mantener un CTA principal visible: “Cuéntanos sobre tu proyecto”.
- Evitar montajes conceptuales que sustituyan indefinidamente a la fotografía.

La imagen debe representar un contexto turístico o territorial, pero no debe insinuar que se trata de un proyecto ejecutado por JoinHook si no lo es.

### 5.2 Recorridos principales — permitir que la persona se reconozca

Se deben presentar dos tarjetas visuales principales y un tercer acceso complementario:

**Tarjeta 1 — Terrenos y espacios**  
Título sugerido: “Conoce el potencial antes de invertir”.  
Párrafo sugerido: “Revisamos contigo el contexto del terreno, su acceso, los servicios conocidos y las condiciones que conviene estudiar antes de definir un proyecto turístico.”  
Acción: “Evaluar el potencial de mi terreno”.  
Imagen: terreno real en contexto, con paisaje, acceso y elementos del entorno. Evitar fotografías que prometan infraestructura inexistente.

**Tarjeta 2 — Negocios turísticos**  
Título sugerido: “Ordena lo que ya está en marcha”.  
Párrafo sugerido: “Alojamientos, restaurantes y servicios turísticos pueden revisar sus procesos, coordinación y experiencia del visitante para identificar oportunidades concretas de mejora.”  
Acción: “Ordenar mi negocio turístico”.  
Imagen: escena auténtica de hospitalidad u operación, como recepción, preparación de un espacio o coordinación de servicio. No presentar una instalación ajena como cliente JoinHook.

**Acceso complementario — Proyectos en desarrollo**  
Título sugerido: “Dale estructura a una idea turística”.  
Párrafo sugerido: “Cuando una iniciativa todavía está tomando forma, ayudamos a ordenar sus componentes, preguntas pendientes y próximos pasos.”  
Acción: “Revisar mi proyecto”.  
Imagen opcional: personas revisando un mapa, croquis o planificación. Si no hay fotografía adecuada, resolver con un elemento gráfico sobrio y no forzar una imagen.

### 5.3 Servicios — mostrar opciones sin saturar

Las cuatro líneas actuales se mantienen como estructura de contenido, pero no es necesario convertir cada una en una gran fotografía:

- Diagnóstico y planificación: fotografía de observación en terreno, análisis o revisión de antecedentes.
- Desarrollo de proyectos: fotografía de planificación de una experiencia, espacio o proyecto.
- Gestión y operación: fotografía de una actividad real de hospitalidad, coordinación o servicio.
- Comercialización y sistemas: mantener presentación secundaria o visual neutra hasta validar el alcance y las capacidades que pueden anunciarse.

Las tarjetas deben tener título, síntesis breve y vínculo a la página de detalle. La imagen debe ser consistente en proporción y tratamiento.

### 5.4 Método JoinHook — explicar el proceso

Conservar las seis etapas: Escuchamos, Observamos, Ordenamos, Diseñamos, Conectamos e Impulsamos.

No se requieren seis fotografías distintas. Una fotografía contextual puede acompañar una línea de tiempo visual o una secuencia numerada. El método debe leerse con rapidez y contar con una página propia para profundizar.

### 5.5 Conocimiento y actualidad

Presentar artículos y notas mediante tarjetas editoriales con:
- imagen temática;
- categoría;
- título;
- extracto breve;
- fecha cuando corresponda;
- acción “Leer artículo” o “Ver nota”.

Cada imagen debe guardar relación directa con el tema del contenido. No reutilizar una foto genérica para artículos de asuntos diferentes.

### 5.6 Cierre

Finalizar con una pregunta directa y un CTA visible. No agregar más bloques promocionales si ya se ha guiado al visitante a una acción clara.

## 6. Patrón para páginas interiores

Cada página de detalle seguirá una estructura visual flexible, no una plantilla rígida de bloques de texto:

1. Encabezado con categoría, título e introducción breve.
2. Imagen principal relevante para la necesidad.
3. Bloques visuales o tarjetas para explicar los aspectos del servicio.
4. Información ampliada: alcance posible, qué se revisa, entregables, dependencias y límites.
5. CTA contextual relacionado con la página.

Ejemplo para “Terrenos con potencial turístico”:
- imagen principal del terreno y su entorno;
- título que plantee la pregunta del propietario;
- breve explicación de por qué el paisaje por sí solo no determina la viabilidad;
- tarjetas visuales para ubicación y acceso, entorno territorial, servicios y condiciones, y brechas por verificar;
- cierre para solicitar una evaluación inicial.

Las fotografías no reemplazan el contenido técnico: lo introducen y ayudan a comprenderlo.

## 7. Criterios de imagen por sección del sitio

| Sección | Tipo de imagen recomendado | Criterio editorial |
|---|---|---|
| Inicio | Territorio, paisaje con contexto o actividad turística | Comunicar el campo de trabajo de JoinHook sin aparentar un caso propio |
| Terrenos | Terreno, accesos, relieve, vegetación y entorno | Mostrar contexto, no prometer factibilidad |
| Negocios turísticos | Hospitalidad y operación | Mostrar procesos reales y situaciones reconocibles |
| Diagnóstico | Observación, revisión y análisis | Comunicar comprensión y orden |
| Desarrollo de proyectos | Planificación, diseño de experiencia o infraestructura | Mostrar estructuración, no afirmar construcción ejecutada |
| Gestión y operación | Servicio, coordinación, recepción y mantenimiento | Hacer visible la operación turística |
| Comercialización y sistemas | Canales, herramientas o trabajo con información | Mantenerse secundario hasta validar alcance |
| Cómo trabajamos | Una imagen contextual más secuencia de seis pasos | Explicar método sin reiterar fotografías |
| Proyectos | Solo casos reales, documentados y autorizados | Sin fotografías que aparenten clientes o resultados inexistentes |
| Conocimiento / Blog | Imagen específica por artículo | Evitar portadas genéricas repetidas |
| Actualidad | Registro auténtico de actividades propias | Publicar solo cuando haya evidencia verificable |
| Nosotros | Fotografía auténtica de la persona o equipo, cuando esté validada | No inventar equipo, experiencia ni trayectoria |
| Colaboraciones | Recursos gráficos por tipo de aporte o fotos autorizadas | No insinuar alianzas formalizadas |
| Formularios y contacto | Diseño limpio y funcional; imagen secundaria opcional | Priorizar comprensión, confianza y privacidad |
| Privacidad | Sin fotografía protagonista | Priorizar legibilidad y acceso a la información |

## 8. Composición, fotografía y consistencia

- Priorizar fotografías horizontales para hero y tarjetas de escritorio; adaptar recortes verticales o cuadrados para móvil cuando el contenido lo requiera.
- Mantener proporciones consistentes entre tarjetas de una misma colección.
- En general, usar proporciones 3:2 o 4:3 en tarjetas y una composición amplia para el hero. No recortar de forma que se pierda el sujeto principal.
- Evitar texto largo superpuesto a fotografías. Títulos y párrafos deben ocupar una zona legible de la tarjeta.
- Usar overlays solo cuando sean necesarios para legibilidad y con contraste comprobado.
- Evitar mosaicos saturados, exceso de redondeo, sombras pesadas y animaciones decorativas.
- La fotografía debe transmitir territorio y hospitalidad, no parecer catálogo de vacaciones, agencia de viajes ni banco genérico de imágenes.

## 9. Paleta y tipografía: identidad JoinHook

La referencia Airbnb no cambia la identidad de JoinHook. Se mantiene la dirección visual propia:

| Rol | Color |
|---|---|
| Primario institucional | Navy `#172B4D` |
| Secundario | Azul pizarra `#49677E` |
| Acento | Terracota `#B66F4E` |
| Acento profundo | Cobre `#965137` |
| Fondo principal | Marfil cálido `#F7F4EE` |
| Fondo secundario | Piedra `#E9E4DA` |
| Texto | Carbón `#242A31` |
| Superficie blanca | `#FFFFFF` |

Tipografías de trabajo: Lora para titulares y énfasis; Inter para lectura, navegación, controles y botones.

La imagen aporta color y contexto; la paleta institucional organiza la interfaz. Evitar reintroducir la antigua gama de verdes en los componentes.

## 10. Reglas de confianza, accesibilidad y publicación

- No usar reseñas, puntuaciones, distintivos de calidad, cifras o testimonios sin evidencia.
- No utilizar fotos de proyectos, clientes, propiedades o colaboradores sin permiso de publicación.
- No presentar una imagen ilustrativa como un resultado ejecutado por JoinHook.
- El texto alternativo debe describir el contenido informativo de la imagen. Las imágenes puramente decorativas deben tener alternativa vacía.
- Mantener contraste, navegación por teclado, foco visible y diseño responsive.
- Optimizar peso y formato de imagen sin sacrificar calidad perceptible.
- Comprobar el recorte en escritorio, tablet y móvil.
- Mantener la regla: **NO EVIDENCE = NO CLAIM**.

## 11. Aplicación por etapas

1. **Diseño editorial:** aprobar la estructura visual de Home y definir título, párrafo, acción e imagen requerida para cada bloque.
2. **Inventario de activos:** revisar las fotografías existentes, identificar faltantes y registrar origen, licencia, autorización y recortes.
3. **Home:** sustituir el hero abstracto y los gráficos geométricos por el sistema visual acordado.
4. **Páginas prioritarias:** adaptar primero Terrenos, Negocios turísticos, Servicios y Cómo trabajamos.
5. **Contenido y páginas secundarias:** incorporar el patrón a Blog, Actualidad, Nosotros, Colaboraciones y Contacto.
6. **Revisión:** QA visual, responsive, accesibilidad, rendimiento y consistencia de paleta antes de abrir el gate técnico de instalación/build.

Esta especificación no autoriza instalación de paquetes, compilación, despliegue ni cambios en cPanel. La implementación seguirá el gate técnico ya definido.

## 12. Relación futura con Ánrrua

El aprendizaje de esta etapa podrá servir más adelante como referencia para Ánrrua: fotografía protagonista, tarjetas informativas, descripciones breves, categorías y exploración intuitiva. Sin embargo, Ánrrua es un producto distinto y podrá requerir búsqueda, filtros, perfiles, disponibilidad, reservas y transacciones.

No trasladar automáticamente la arquitectura, navegación, contenido ni flujos de JoinHook a Ánrrua. Primero se consolidará la web institucional de JoinHook; después se definirá una experiencia propia para Ánrrua a partir de sus usuarios y funciones.

---

**Regla final:** ninguna imagen se incorpora solo porque “se ve bonita”. Debe tener una función, un contexto, un título, una explicación breve, un destino y un origen autorizado.
