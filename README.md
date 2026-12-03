# Sistema Web de Gestión Inmobiliaria — Grupo 5 (ESPE)

Proyecto semestral de la asignatura **Modelos de Procesos de Desarrollo de Software** (Ingeniería en Software, 4.º nivel), desarrollado bajo las normas **ISO/IEC/IEEE 12207:2026**, **ISO/IEC/IEEE 29148:2018** e **ISO/IEC/IEEE 15289:2019**.

- **Docente / Cliente simulado:** Ing. Eleana Jeréz
- **Modelo de ciclo de vida:** Incremental evolutivo (I1: 18/12/2026 | I2 Producción: 01–04/02/2027)

## Integrantes — Grupo 5
- **Said Pastor** — Líder de proyecto y Arquitecto de Software
- **Joseph Medina** — Analista de requisitos y Arquitecto de Software
- **César Vargas** — Desarrollador backend y Arquitecto de BD
- **Josué Rojas** — Desarrollador frontend y QA

## Estructura del repositorio

| Ruta | Contenido |
| :--- | :--- |
| `docs/inicio/` | Actividad 1: Acta de Inicio (`v1.1`) y Especificación de Requisitos (`SRS v1.1`) |
| `docs/analisis/` | Actividad 2: Documento de Análisis del Sistema (`Grupo5_DAS.docx` y `Grupo5_DAS.pdf`) |
| `docs/diseno/` | Actividad 2: Documento de Arquitectura y Diseño (`Grupo5_DADS.docx` y `Grupo5_DADS.pdf`) |
| `docs/diseno/diagramas/` | Fuentes editables `.drawio` del DADS (`DCOMP-01`, `DD-01`, `DS-01` y `MER-01`) |
| `docs/diseno/ui/` | Prototipos wireframe `.drawio` (`PANT-01` a `PANT-06`) |
| `modelos/` | Fuentes editables `.drawio` del DAS (`DAS-01`, `DA-01..03`, `UC-01` y `DAS-02`) |
| `db/` | Scripts SQL (`schema.sql`) y migraciones versionadas para PostgreSQL 17 |
| `evidencias/` | Evidencias de elicitación y revisiones del equipo |

## Control de configuración (ISO/IEC/IEEE 12207:2026 §6.3.5)
- **Ramas:** `main` (entregas estables), `develop` (integración) y `feature/<modulo>-<descripcion>`.
- **Commits semánticos:** `docs`, `feat`, `fix`, `test`, `chore`.
- **Revisión por pares:** Toda integración a `develop` requiere Pull Request aprobado por al menos un integrante del equipo.
- **Seguridad:** No se almacenan archivos `.env`, credenciales ni datos personales reales en este repositorio.