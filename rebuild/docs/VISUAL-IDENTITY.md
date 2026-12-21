# Sistema visual web — JoinHook

**Fecha:** 2026-12-21  
**Aplicación:** sitio institucional `joinhook.cl`  
**Estado:** DIRECCIÓN VISUAL SELECCIONADA PARA LA RECONSTRUCCIÓN / APLICACIÓN GLOBAL INICIAL EN CSS / REVISIÓN DE COMPONENTES Y CONTRASTE PENDIENTE

## 1. Intención visual

Construir una experiencia profesional, editorial, contemporánea y cercana al territorio. Debe transmitir criterio, confianza, organización, hospitalidad y comprensión de proyectos turísticos. La tecnología debe sentirse útil y clara, no fría ni protagonista.

La identidad visual debe ayudar a entender el servicio y facilitar la decisión de contacto; no debe parecer una agencia de viajes, una plantilla genérica de hotel o una marca de aventura extrema.

## 2. Paleta de color

| Token | Rol | HEX | Uso recomendado |
|---|---|---|---|
| Navy institucional | Color primario | `#172B4D` | Navegación, CTA principales, títulos destacados, estructura |
| Azul pizarra | Secundario | `#49677E` | Texto secundario, apoyos, detalles e información |
| Terracota | Acento | `#B66F4E` | Énfasis, pequeños indicadores, enlaces y detalles |
| Cobre oscuro | Acento profundo | `#965137` | Variantes de acento que requieran mayor profundidad |
| Marfil cálido | Fondo principal | `#F7F4EE` | Fondo general y superficies claras |
| Piedra | Fondo secundario / bordes | `#E9E4DA` | Tarjetas, separadores y superficies de apoyo |
| Carbón | Texto principal | `#242A31` | Texto de lectura y fondos oscuros |
| Blanco | Neutro | `#FFFFFF` | Texto sobre fondos oscuros y superficies puntuales |

Evitar recuperar como base el verde bosque de las propuestas visuales anteriores. Esta paleta azul marino–pizarra–terracota/cobre es la referencia de la reconstrucción web.

## 3. Tipografía

- **Lora:** titulares, títulos editoriales y frases de énfasis. Usar pesos legibles; no convertir párrafos completos en serif.
- **Inter:** párrafos, navegación, formularios, botones, etiquetas, controles y microcopy.

No introducir una tercera familia tipográfica sin una razón visual y una revisión de consistencia. Mantener jerarquías claras, ancho de lectura cómodo y tamaños adaptables.

## 4. Variables CSS

La hoja global `rebuild/apps/web/src/styles.css` mantiene los siguientes roles:

| Variable | Valor |
|---|---|
| `--jh-paper` | `#F7F4EE` |
| `--jh-paper-soft` | `#E9E4DA` |
| `--jh-ink` | `#242A31` |
| `--jh-primary` | `#172B4D` |
| `--jh-primary-dark` | `#242A31` |
| `--jh-accent` | `#B66F4E` |
| `--jh-accent-dark` | `#965137` |
| `--jh-accent-soft` | `#E9E4DA` |
| `--jh-muted` | `#49677E` |
| `--jh-line` | `#E9E4DA` |
| `--jh-line-strong` | `#49677E` |
| `--jh-body` | `Inter` |
| `--jh-display` | `Lora` |

Los componentes deben consumir tokens compartidos siempre que sea posible. Evitar valores hex sueltos y tonos de otras paletas sin justificación documentada.

## 5. Composición e interfaz

- Home relativamente breve, con hero explícito y dos recorridos principales.
- Diseños con aire, márgenes generosos y jerarquía tipográfica.
- Tarjetas y superficies con bordes discretos; sombras suaves solo cuando aporten profundidad.
- Botones con texto de acción claro y jerarquía visual consistente.
- El color de acento debe utilizarse con moderación; no competir con el CTA principal.
- Mantener navegación reconocible y navegación móvil sencilla.
- Formularios de una columna en móvil, etiquetas visibles, instrucciones breves y errores comprensibles.
- Evitar animaciones que dificulten la lectura; respetar `prefers-reduced-motion`.

## 6. Fotografía, ilustración y recursos

Priorizar fotografía propia, original o con licencia verificable: terrenos, paisaje contextualizado, hospitalidad, operación, personas trabajando, infraestructura y situaciones reales de gestión turística.

Evitar fotografías genéricas de stock que hagan pensar en una agencia de viajes o que sugieran clientes, propiedades, instalaciones, proyectos, resultados o alianzas que no existan. No utilizar logos de terceros sin autorización. Registrar para cada activo: archivo, autor/fuente, licencia, fecha y página de destino.

Las formas abstractas y los diagramas pueden apoyar la composición, pero no sustituir indefinidamente las fotografías finales. El hero visual de la fundación actual es conceptual/provisional.

## 7. Accesibilidad y control de calidad visual

Tomar WCAG 2.2 como referencia de diseño y pruebas. Comprobar contraste real de combinaciones, foco visible, navegación por teclado, estructura semántica, textos alternativos, etiquetas de formulario y estados de error. No declarar conformidad WCAG sin evaluación.

Revisar desktop, tablet y móvil. Comprobar que los títulos no se desborden, los botones se distingan, las imágenes tengan propósito y las interfaces no dependan solo del color.

## 8. Alcance y estado

Esta especificación define la dirección visual del sitio institucional y sus tokens iniciales. No representa un Brand Kit global ya aprobado para todos los productos o aplicaciones de JoinHook.

La actualización de tokens globales no sustituye una auditoría visual completa de todos los componentes. Los gradientes, ilustraciones, superficies, formularios y estados deben terminar de alinearse en la siguiente revisión visual.

No se ha ejecutado build ni QA visual en navegador para esta actualización. Cualquier afirmación sobre renderizado final o contraste medido queda pendiente de verificación.
