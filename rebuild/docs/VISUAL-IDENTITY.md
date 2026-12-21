# Sistema visual web — JoinHook

**Fecha:** 2026-12-21  
**Aplicación:** sitio institucional `joinhook.cl`  
**Estado:** DIRECCIÓN VISUAL DEFINIDA / TOKENS CSS GLOBALES ACTUALIZADOS / ESTILOS DE COMPONENTES Y QA PENDIENTES

## 1. Intención visual

La interfaz debe captar primero mediante lo visual y permitir profundizar después. Se inspira en principios de exploración de Airbnb —fotografía protagonista, navegación sencilla, tarjetas comparables, jerarquía clara y recorridos intuitivos— sin copiar su producto, ni convertir JoinHook en un marketplace o sistema de reservas.

JoinHook debe sentirse profesional, territorial, contemporáneo, cercano y confiable. Evitar una web corporativa pesada, bloques extensos de texto, íconos turísticos genéricos y fotografías de stock sin contexto.

## 2. Paleta cromática acordada para la interfaz web

| Token | Nombre | HEX | Uso |
|---|---|---|---|
| `--jh-navy` | Azul marino mate | `#19334A` | Navegación, títulos, estructura, texto sobre superficies claras |
| `--jh-arrayan` | Naranja corteza de arrayán | `#B96843` | CTA principal, acentos pequeños y elementos que deben llamar la atención |
| `--jh-forest` | Verde bosque mate | `#496653` | Detalles territoriales, estados secundarios, elementos de apoyo |
| `--jh-sage` | Verde salvia forestal | `#91A88F` | Fondos suaves, superficies de tarjetas y bloques de contenido |
| `--jh-calypso` | Calipso cielo | `#78B9C8` | Acentos luminosos, apoyos visuales y detalles |
| `--jh-paper` | Marfil cálido | `#F5F2EA` | Fondo base principal |
| `--jh-ink` | Carbón azulado | `#26343B` | Texto principal y contraste |
| `--jh-bark-sand` | Arena corteza | `#D9C9B8` | Bordes, separadores y superficies secundarias |

### Comportamiento del color

- Marfil cálido y blanco pueden dominar las superficies; no llenar toda la página con fondos de color.
- Azul marino define estructura y jerarquía.
- Verde bosque y verde salvia deben coexistir: el primero es profundo; el segundo aporta luz y amplitud.
- Naranja arrayán se reserva para acciones primarias y acentos puntuales, no para grandes superficies continuas.
- Calipso se utiliza con moderación para dar aire y contraste.
- Texto sobre verde salvia o calipso: preferir azul marino o carbón; comprobar contraste real antes de publicar.

### Sombras

Sombra ordinaria: azul marino de baja opacidad, por ejemplo `rgba(25, 51, 74, 0.12)`.  
Halo excepcional: naranja arrayán muy tenue, por ejemplo `rgba(185, 104, 67, 0.14)`.  
No utilizar sombras naranjas intensas ni glow decorativo constante.

## 3. Tipografía

- **Lora:** titulares, títulos editoriales y frases de énfasis.
- **Inter:** párrafos, navegación, botones, formularios, etiquetas, controles y microcopy.

Mantener jerarquía clara, párrafos breves y ancho de lectura cómodo. No introducir una tercera familia sin justificarla.

## 4. Principios de interfaz

1. **Primero captar, después explicar.** Hero visual fuerte, un mensaje central y CTA claro.
2. **Fotografía con propósito.** Cada imagen debe tener título o contexto y un párrafo corto que explique qué está mostrando o qué necesidad representa.
3. **Exploración por tarjetas.** Recuadros consistentes, bordes suaves, botones reconocibles, imágenes de proporción coherente y textos breves.
4. **Continuidad de componentes.** Mantener el mismo lenguaje de botones, recuadros, radios, bordes, sombras y estados en todas las secciones.
5. **Profundidad progresiva.** La Home orienta y distribuye; cada página interior amplía alcance, metodología, condiciones y detalles.
6. **Sin señales falsas.** No añadir valoraciones, testimonios, casos, clientes, cifras, alianzas ni resultados no demostrados y autorizados.

## 5. Carruseles y secciones con imágenes

La sección visual identificada en la maqueta Canva como **“Encuentra tu camino para avanzar”** queda definida como un carrusel horizontal de tarjetas visuales cuando el contenido que se presente sea comparable y tenga más elementos que el ancho visible.

Comportamiento esperado:
- Deslizamiento horizontal izquierda/derecha.
- En escritorio: controles de anterior/siguiente y posibilidad de arrastrar cuando sea compatible; mostrar parte de la siguiente tarjeta para sugerir continuidad.
- En móvil: desplazamiento táctil natural.
- Accesibilidad por teclado y foco visible.
- No activar reproducción automática.
- No esconder información crítica exclusivamente dentro de un carrusel.
- Respetar `prefers-reduced-motion`.

Las secciones que continúan más abajo pueden usar otro carrusel, una cuadrícula fija de imágenes o una imagen editorial única. La decisión se toma según el propósito y la cantidad de contenido; no convertir todas las secciones en carruseles por defecto.

Cada tarjeta visual debe tener:
- Imagen real o autorizada.
- Título corto y descriptivo.
- Un párrafo breve.
- CTA con destino reconocible cuando corresponda.
- Texto alternativo que describa la imagen; no utilizar el alt como espacio de publicidad.

Los carruseles son un comportamiento de frontend por implementar y probar. Una maqueta estática de Canva no demuestra que el deslizamiento ya funcione.

## 6. Fotografía y recursos

Priorizar fotografía propia, original o con licencia verificable: paisaje contextualizado, terrenos, hospitalidad, operación turística, personas trabajando, infraestructura y experiencias reales de gestión.

Evitar imágenes genéricas que hagan pensar en una agencia de viajes, o que sugieran clientes, instalaciones, propiedades, proyectos, resultados o alianzas que no existan. No crear un logotipo sustituto: usar el activo oficial una vez entregado/verificado.

Registrar por cada activo: archivo, autor/fuente, licencia, fecha y sección de destino. Los espacios fotográficos de Canva son placeholders hasta insertar material aprobado.

## 7. Accesibilidad y control visual

Usar WCAG 2.2 como referencia de diseño y pruebas. Comprobar contraste real, foco visible, navegación por teclado, estructura semántica, textos alternativos, etiquetas de formulario y estados de error. No declarar conformidad sin evaluación.

Revisar escritorio, tablet y móvil. Comprobar que títulos y botones no se desborden, que las imágenes tengan propósito y que la interfaz no dependa solo del color.

## 8. Fuente de diseño y estado

La maqueta visual revisada por el usuario es la referencia para el patrón de tarjetas, botones, recuadros, fotografía y exploración vertical. La última página abierta en Canva corresponde al diseño `DAHeZ7EoaBc` (JoinHook institutional homepage website): https://www.canva.com/d/HjshgxcSyLAF43o

La paleta de este documento reemplaza para la web institucional las anteriores especificaciones cromáticas documentadas en archivos de trabajo. No implica que exista un Brand Kit de Canva ni un sistema global aprobado para otros productos.

La identidad institucional JoinHook debe mantenerse separada de Ánrrua. Ánrrua podrá tomar aprendizajes de la experiencia una vez consolidada la web de JoinHook, pero conservará su propia identidad, producto y arquitectura.

**Estado:** criterio visual definido; componentes Angular/CSS, fotografías finales, carruseles, responsive, accesibilidad y QA todavía requieren implementación y evidencia.
