# Dirección UX e interacción — JoinHook

**Fecha:** 2026-12-21  
**Producto:** sitio institucional JoinHook  
**Estado:** CRITERIOS DEFINIDOS / IMPLEMENTACIÓN PENDIENTE

## 1. Principio rector

La persona primero comprende visualmente que está en el lugar adecuado; después explora y profundiza. No presentar toda la información de JoinHook en la portada.

**Principio editorial:** una imagen debe comunicar; un título debe orientar; un párrafo breve debe dar contexto; un clic debe profundizar.

## 2. Referencia de experiencia

Tomar como benchmark de interfaz la página de Airbnb de casas rodantes en Europa compartida por el usuario: https://www.airbnb.cl/europe/stays/rvs

Adoptar únicamente los principios útiles:
- búsqueda y navegación fáciles de localizar cuando sean pertinentes;
- fotografías protagonistas;
- tarjetas visualmente comparables;
- títulos directos y descripciones breves;
- exploración intuitiva y progresiva;
- jerarquía clara y reducción de fricción.

No copiar la interfaz, los componentes de reservas ni la lógica marketplace. JoinHook es un sitio institucional de acompañamiento y desarrollo de proyectos turísticos, no una plataforma para reservar alojamientos.

## 3. Estructura de contenido visual en Home

- Hero: propuesta de valor, párrafo breve, CTA principal y fotografía territorial protagonista.
- Entradas por necesidad: terreno con potencial turístico y negocio turístico existente.
- Sección **“Encuentra tu camino para avanzar”**: carrusel horizontal de tarjetas con imagen, título, párrafo de contexto y CTA.
- Secciones siguientes: según el contenido, usar carruseles secundarios, cuadrículas de tarjetas fijas o imagen editorial con texto breve.
- Servicios: tarjetas para diagnóstico y planificación, desarrollo de proyectos, gestión y operación; cualquier otra línea permanece condicional a validar alcance.
- Cierre: CTA de contacto claro.

La página puede crecer hacia abajo por secciones; no debe convertirse en un flujo infinito ni repetir el mismo tipo de carrusel en cada bloque.

## 4. Párrafo asociado a cada imagen

Cada tarjeta o bloque visual debe incluir un pequeño texto que agregue información, no una repetición ornamental del título. La secuencia recomendada es:
1. Imagen.
2. Título concreto.
3. Párrafo de una o dos frases que diga para quién es, qué problema aborda o qué puede explorar.
4. CTA explícito, cuando exista una siguiente acción.

Ejemplo de tono:
- **Terrenos con potencial:** “Explora las condiciones de tu terreno, reconoce brechas y descubre qué conviene revisar antes de avanzar.”
- **Negocios turísticos:** “Ordena tu operación, mejora la experiencia de tus visitantes y prioriza oportunidades de mejora.”
- **Proyectos en desarrollo:** “Estructura tu idea, ordena sus etapas y define próximos pasos.”

No escribir texto incrustado en la fotografía como única fuente de información. Incluir texto real del sitio para lectura, accesibilidad y SEO.

## 5. Reglas de carrusel

El carrusel horizontal es adecuado para la sección **“Encuentra tu camino para avanzar”** si hay suficientes tarjetas similares para explorar. Requisitos de implementación:
- desplazamiento izquierda/derecha;
- botones anterior/siguiente en escritorio;
- desplazamiento táctil en móvil;
- foco y operación por teclado;
- scroll-snap o mecanismo equivalente con movimiento suave;
- indicador claro de que hay contenido fuera del área visible;
- sin autoplay;
- respetar movimiento reducido;
- conservar una alternativa de cuadrícula o flujo lineal si el viewport no soporta el patrón o si mejora la accesibilidad.

Los bloques posteriores se seleccionarán uno a uno: carrusel solo cuando ayude a comparar/explorar varios elementos homogéneos; cuadrícula fija cuando el contenido deba verse completo a primera vista; imagen editorial única para contar o contextualizar.

## 6. Componentes

Mantener consistencia en:
- botones principales y secundarios;
- tarjetas/recuadros;
- esquinas y radios;
- bordes y sombras;
- jerarquía de títulos y párrafos;
- estados hover/focus/disabled;
- espaciado y proporciones de imagen.

No rediseñar los controles de una sección sin trasladar el cambio al sistema compartido.

## 7. Color y fotografía

La paleta vigente está especificada en `VISUAL-IDENTITY.md`. No usar paletas antiguas. Fotografías reales, propias o licenciadas; no inventar clientes, testimonios, propiedades ni proyectos. Los placeholders de Canva deben sustituirse antes de publicar.

## 8. Separación de productos

Esta dirección UX se aplica al sitio institucional JoinHook. Ánrrua es un producto separado y posterior. Solo cuando JoinHook esté consolidado se evaluará trasladar patrones de navegación, exploración y tarjetas a Ánrrua, adaptados a su propio propósito de marketplace.

## 9. Criterios de aceptación futuros

- El usuario identifica qué hace JoinHook y a quién acompaña en pocos segundos.
- Las dos entradas principales por necesidad son distinguibles.
- Los textos asociados a las imágenes aportan contexto específico.
- El carrusel funciona realmente en escritorio y móvil, sin autoplay.
- La navegación y los CTAs son consistentes.
- Las páginas de detalle aportan información adicional sin duplicar innecesariamente la Home.
- Fotografías y afirmaciones poseen procedencia/autorización verificables.
- No se confunde JoinHook con una agencia de viajes, motor de reservas o marketplace.
- QA responsive, teclado, contraste y rendimiento completado antes de publicar.

**Regla de control:** NO EVIDENCE = NO CLAIM.
