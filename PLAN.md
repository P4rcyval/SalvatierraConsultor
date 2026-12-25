# Plan de Proyecto — SalvatierraConsultor

Sitio web profesional para el **Lcdo. Edgardo J. Salvatierra** — Perito Evaluador Certificado, Auditor Forense y Contador Público (Venezuela).

## Estado actual (verificado en el repo)

**Hecho:**
- Frontend Angular 18 + Tailwind: página `home` (hero, 4 servicios, perfil, contacto) y página `recursos` (Centro de Información Tributaria y Legal 2026, tabs SENIAT / SAREN / IVS).
- Componentes: navbar, footer y `contact-form` (Reactive Forms con validación).
- Backend Express 5 + pg: `GET /api/health`, `POST /api/contacto` (valida y guarda en tabla `contactos`, creada automáticamente por `initDb`).
- `ContactService` conectado a `environment.apiUrl` (hoy: `http://localhost:3000/api`).
- `.gitignore` correcto (`.env`, `node_modules`, `dist`). Carpeta legacy `COEWeb-Front` eliminada de todas las ramas.

**Pendiente:**
- Dependencias SIN instalar (no hay `node_modules` en frontend ni backend).
- No hay `backend/.env` (solo `.env.example`: PORT, DB_USER, DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT).
- No hay PostgreSQL configurado para este proyecto.
- Footer con datos de relleno (teléfono +54 Argentina, dirección genérica). Foto/logo es un placeholder (💼).
- Sin README de proyecto, sin SEO/meta tags, sin tests, sin despliegue.

## Fases

### Fase 1 — Levantar el proyecto en local (1 sesión)
- [ ] `npm install` en `frontend/` y `backend/`.
- [ ] `docker-compose.yml` con PostgreSQL 16-alpine (puerto 5433 para no chocar con portal-db de PortalDeCalidad).
- [ ] Crear `backend/.env` desde `.env.example` con las credenciales del contenedor.
- [ ] Verificar E2E local: `ng serve` (4200) → formulario → `POST /api/contacto` (3000) → fila en tabla `contactos`.

### Fase 2 — Contenido real (requiere datos del cliente)
- [ ] Footer/navbar: teléfono, dirección y email reales (Venezuela, no +54).
- [ ] Foto profesional o logo del Lcdo. Salvatierra (reemplazar placeholder).
- [ ] Revisar textos de la pestaña `recursos` (normativa 2026 vigente).
- [ ] SEO: `<title>`, meta description, Open Graph, favicon.

### Fase 3 — Calidad y robustez
- [ ] Test E2E del formulario de contacto con Playwright + TypeScript.
- [ ] Backend: validación de formato de email/teléfono, rate-limit básico y honeypot anti-spam.
- [ ] (Opcional) Notificación por email al recibir un contacto (nodemailer + SMTP).
- [ ] README.md del proyecto: qué es, stack, cómo correrlo.

### Fase 4 — Producción y despliegue
- [ ] Decidir hosting: VPS con Docker (completo) vs. frontend estático (Vercel/Netlify) + backend (Render/VPS).
- [ ] `environment` de producción con apiUrl real (o proxy nginx `/api` → backend).
- [ ] Dockerfile de frontend (build + nginx) y de backend; compose de producción.
- [ ] Dominio `salvatierraconsultor.com` + SSL (Let's Encrypt).
- [ ] Backup automático de la base `contactos`.

### Fase 5 — Evolución (post-lanzamiento)
- [ ] Panel admin con login para leer los mensajes de contacto.
- [ ] Blog informativo (el footer ya lo anuncia).
- [ ] Analíticas (plausible/umami o GA).

## Decisiones abiertas (responder para arrancar)
1. Datos de contacto reales: teléfono, dirección, email.
2. ¿Hay foto/logo del cliente?
3. ¿Dónde se va a desplegar? ¿El dominio `salvatierraconsultor.com` ya está comprado?
4. ¿Notificación por email al recibir un contacto, o solo guardar en BD por ahora?
