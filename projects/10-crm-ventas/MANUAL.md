# 10 — CRM / Ventas

## Propósito
Gestionar prospectos, clientes, personas de contacto, organizaciones, oportunidades, propuestas, seguimiento, servicios contratados y relación con destinos turísticos.

## Fuente técnica y ubicación
El dominio CRM pertenece a **JoinHook OS**. Su fuente técnica es el backend del repositorio privado fjcamp/joinhook-os:
- PostgreSQL + Prisma en backend/prisma.
- Express + TypeScript en backend/src.
- Documentación canónica: https://github.com/fjcamp/joinhook-os/tree/main/docs/crm

El backend ya contiene una base inicial con User, Lead, Service y Conversation. La evolución debe ser aditiva y preservar los registros existentes. No crear un segundo CRM en el sitio público fjcamp/joinhook.

## Captación web — flujo obligatorio

1. La persona interesada entra voluntariamente a joinhook.cl.
2. Completa el Formulario A público.
3. El formulario envía sus datos mediante HTTPS a un endpoint server-side del backend CRM.
4. La API valida, anti-spam, aplica idempotencia y guarda la recepción y Lead en la base central de JoinHook CRM.
5. CRM deja la solicitud en estado NEW / NEEDS_CONTACT, asigna responsable y genera una alerta interna.
6. Francisco o el responsable contacta a la persona por el canal que indicó y registra el resultado y la próxima acción.
7. Durante/después de la entrevista se completa el Formulario B interno, con el Formulario A precargado; no se duplica el cliente ni el Lead.

WordPress/Divi es la interfaz de captación; no es la base maestra. El correo de alerta no reemplaza el registro CRM. No guardar en WordPress, email o JavaScript público credenciales de base de datos. La conexión al CRM es server-side mediante API. El formulario A/B y sus campos están especificados en JH-CRM-FRM-001.

## Arquitectura y compatibilidad con Ánrrua
- Identidad común Party: personas y organizaciones con UUID estables.
- Una organización puede tener múltiples contactos y destinos.
- Los vínculos comerciales se registran por producto: JOINHOOK y ANRRUA.
- JoinHook CRM administra relación comercial, oportunidades, servicios y onboarding.
- Ánrrua administra sus cuentas de anfitrión, destinos publicados, inventario, reservas y finanzas.
- Los productos conservan bases de datos e IDs locales propios; se conectan mediante API, referencias externas y eventos versionados.
- No crear FK entre bases ni sincronizar datos completos por defecto.
- Solo se comparte información mínima con Ánrrua cuando existe finalidad, autorización/base jurídica aplicable y un proceso de onboarding aceptado.

## Documentación técnica vigente
- [Arquitectura CRM](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/README.md)
- [Modelo de datos Party-first](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/DATA-MODEL-V1.md)
- [Flujo público web → CRM central](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/PUBLIC-WEB-TO-CRM-INTAKE-FLOW.md)
- [Contrato de integración Ánrrua](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/ANRRUA-INTEGRATION-CONTRACT-V1.md)
- [Roadmap y criterios de aceptación](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/IMPLEMENTATION-ROADMAP-V1.md)
- [Formularios A/B y decisión de plataforma](https://github.com/fjcamp/joinhook-os/blob/main/docs/crm/JH-CRM-FORMS-AND-PLATFORM-DECISION-2026-11-19.md)

## Tecnologías
**Decisión lógica:** reutilizar el backend existente de JoinHook OS (Express/TypeScript/Prisma/PostgreSQL) para el módulo CRM.

**Pendiente de verificación física:** confirmar proveedor, base real usada por JoinHook OS, aislamiento respecto de Finance, estado de PostgreSQL en cPanel, Node.js 20/Passenger, cuotas y backup/restore. No crear ni desplegar una base nueva hasta cerrar esa auditoría.

Ruby on Rails, Next.js + TypeScript, Django + Python y Laravel + PHP permanecen como alternativas comparativas del catálogo general, no como tecnologías simultáneas para el mismo CRM.

## Reglas
- Toda oportunidad debe tener estado, responsable, fecha de actualización y trazabilidad.
- Los datos declarados por clientes permanecen como no verificados hasta contar con evidencia.
- No usar email, teléfono ni RUT como clave primaria.
- Agentes pueden sugerir acciones, pero no modificar identidades, permisos, datos compartidos ni consentimiento fuera de sus permisos.
- No guardar PII real de clientes en GitHub.
- No declarar formulario, base, API o integración como operativos hasta completar pruebas de punta a punta.
