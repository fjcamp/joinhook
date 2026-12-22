# Registro de activos visuales — JoinHook

**Estado inicial:** estructura preparada; fotografías reales aún pendientes de selección y autorización.

## Reglas obligatorias

Cada archivo debe tener registro de:
- nombre final, identificador y checksum;
- sección/ruta y propósito editorial;
- autor/fotógrafo o fuente;
- URL de origen y fecha de obtención;
- licencia o autorización y su alcance;
- texto alternativo y pie de foto;
- orientación, proporción y recorte;
- optimización y fecha de revisión.

No publicar fotografías que puedan interpretarse como instalaciones, clientes, proyectos ejecutados, alianzas o resultados de JoinHook si esa relación no existe o no está autorizada.

## Activos requeridos

| Archivo sugerido | Uso | Estado |
|---|---|---|
| hero-territorio.webp | Home / hero | PENDIENTE |
| camino-terrenos.webp | Carrusel / terrenos | PENDIENTE |
| camino-negocios.webp | Carrusel / negocios turísticos | PENDIENTE |
| camino-proyectos.webp | Carrusel / proyectos en desarrollo | PENDIENTE |
| servicio-diagnostico.webp | Página / diagnóstico | PENDIENTE |
| servicio-desarrollo.webp | Página / desarrollo de proyectos | PENDIENTE |
| servicio-operacion.webp | Página / gestión y operación | PENDIENTE |

## Ubicación

Los recursos públicos se incorporarán bajo apps/web/src/assets/images/ y se referenciarán desde Angular con rutas absolutas bajo /assets/images/. El builder copia esta carpeta al artefacto de producción.

No poner imágenes dentro del repositorio hasta comprobar derechos, calidad, recorte desktop/móvil, texto alternativo y aprobación editorial.
