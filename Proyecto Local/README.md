# Sistema Web de Gestión Inmobiliaria — Incremento 1 (Grupo 5 · ESPE)

Implementación local del **Incremento 1 (Núcleo Operativo)** alineada estrictamente con los documentos base del equipo:
- **SRS v1.1** (`Grupo5_SRS.pdf`)
- **DAS v1.1** (`Grupo5_DAS.pdf`)
- **DADS v1.1** (`Grupo5_DADS_v1.1.pdf`: `DCOMP-01`, `DD-01`, `DS-01`, `MER-01`, `PANT-01`..`PANT-06`)
- Procesos de **Verificación (§6.4.9)** y **Validación (§6.4.11)** bajo **ISO/IEC/IEEE 12207:2026**.

---

## 1. Arquitectura implementada (DCOMP-01 y DD-01)

| Contenedor Docker | Tecnología | Puerto | Límite RAM (`mem_limit`) | Responsabilidad |
| :--- | :--- | :--- | :--- | :--- |
| `frontend` | Nginx Alpine + HTML5/CSS3/JS ES6+ + Bootstrap 5 | `127.0.0.1:8080 -> 80` | `64 MB` | SPA responsiva (`>= 360 px`) para `PANT-01`..`PANT-06` y proxy `/api/` |
| `backend` | Node.js 20 LTS + Express (`helmet`, `bcryptjs`, `express-session`, `pg`, `decimal.js`, `multer`, `pdfkit`, `nodemailer`) | Interno `3000` | `384 MB` | Capa de Comunicación y Seguridad + `COMP-01` a `COMP-09` + volumen privado `pdf_storage_vol` |
| `postgres` | PostgreSQL 17 Alpine | Interno `5432` (sin exposición pública) | `256 MB` | Esquema físico `MER-01` (17 tablas, `NUMERIC(12,2)`, `CHECK`, `FK`, `ACID`) + `pg_data_vol` |

Total de techo configurado: **704 MB RAM** (`ADR-01` / `RNF-06`).

---

## 2. Alcance del Incremento 1 vs. Incremento 2 (SRS §6.1)

### Implementado en Incremento 1 (22 RF / 16 HU)
- **M1 (`COMP-01` · `RF-01` a `RF-10`)**: Autenticación con 3 roles (`ADMIN`, `PROPIETARIO`, `ASISTENTE`), sesión de 30 min (`HttpOnly`), CRUD usuarios (bloqueo `409` al eliminar propietario con propiedades), asignaciones y delegación `puede_contratos`, aislamiento estricto RBAC (`401`/`403`), CRUD + baja lógica de propiedades (10 propiedades sintéticas iniciales), historial de cambio de modalidad (`RN-08`), inquilinos y administradores externos sin credenciales (`RN-10`).
- **M2 (`COMP-02` · `RF-11` a `RF-14`)**: Registro de contratos notariados PDF (`<= 10 MB`, `.pdf`, `application/pdf`, firma `%PDF-`) fuera de la BD con huella `SHA-256` (`RN-09`), comisión fija `20/25/30 %` (`RN-01`), bloqueo de segundo contrato de administración vigente (`RN-07`), descarga autenticada con verificación `SHA-256` (`RNF-01`), estados automáticos (`RN-05`) y alertas visuales + SMTP/STARTTLS (`RF-14`).
- **M3 (`COMP-03` · `RF-15` a `RF-17`)**: CRUD de inventario valorizado en propiedades amobladas, cálculo exacto en servidor (`decimal.js`) excluyendo ítems `DADO_DE_BAJA` (`RN-04`), baja con motivo (`DANO`, `ROBO`, `DESGASTE`) y reemplazo vinculado sin cobros automáticos (`P-04`).
- **M4 (`COMP-04` · `RF-19` a `RF-23`)**: Cobros de renta fija sin moras ni pagos parciales (`P-13`) con emisión automática de Recibo PDF secuencial (`REC-000001`), garantías en custodia separadas de la utilidad operativa (`RN-02`/`RN-11`), egresos operativos por categoría permitida (sin gastos de inversión, `P-08`), confirmación explícita de excepción contractual (`RN-03`) y carga histórica inicial de **3 meses de 2026** (Sep, Oct y Nov 2026).

### Planificado para Incremento 2 (transparente — `HTTP 501`)
- `RF-18`: Generación de Acta de Entrega valorizada en PDF (`GET /api/propiedades/:id/acta-pdf` -> `501`).
- **M5 (`COMP-05` · `RF-24` a `RF-26`)**: Lectura por código del informe PDF de Airbnb y liquidaciones mensuales (`/api/liquidaciones*` -> `501`).
- **M6 (`COMP-06` · `RF-27` a `RF-32`)**: Reportes consolidados, gráficos, exportación PDF/XLSX/CSV e interfaz de cierre mensual (`/api/reportes*`, `/api/cierres*` -> `501`). *(Nota: las tablas `cierre_mensual` y `bitacoras_auditorias` y el bloqueo `409` de escritura en mes cerrado ya operan en el backend desde I1).*

---

## 3. Cómo ejecutar el proyecto en local

### Opción recomendada: Docker Compose (DD-01 / RNF-06)
1. Asegúrese de tener **Docker Desktop** (o Docker Engine en VM Ubuntu 22.04) iniciado.
2. Copie `.env.example` a `.env` y ajuste sus valores locales si lo desea:
   ```powershell
   Copy-Item .env.example .env
   ```
3. Levante los 3 contenedores con un solo comando:
   ```powershell
   docker compose up -d --build
   ```
4. Abra en su navegador: **`http://localhost:8080`**
5. Para evidenciar el consumo real de RAM (`RNF-06` / `RV`):
   ```powershell
   docker stats --no-stream
   ```
6. Para detener y limpiar volúmenes de prueba:
   ```powershell
   docker compose down -v
   ```

### Cuentas sintéticas locales de prueba (sin datos personales reales)
| Rol | Correo | Contraseña | Alcance en datos semilla |
| :--- | :--- | :--- | :--- |
| `ADMIN` | `admin@inmobiliaria-g5.local` | `Admin2026!` | Acceso global (10 propiedades) + gestión de usuarios y asignaciones |
| `PROPIETARIO` | `propietario1@inmobiliaria-g5.local` | `Propietario2026!` | Dueño de propiedades `#1` a `#8` (bloqueado `403` en `#9` y `#10`) |
| `PROPIETARIO` | `propietario2@inmobiliaria-g5.local` | `Propietario2026!` | Dueño de propiedades `#9` y `#10` (ideal para pruebas cruzadas `RNF-01`) |
| `ASISTENTE` | `asistente@inmobiliaria-g5.local` | `Asistente2026!` | Asignado a `#1` y `#2` (con delegación contratos) y `#3`, `#6` (sin delegación) |

---

## 4. Ejecución de pruebas automatizadas y cobertura (RNF-10 / Evidencia RV)

```powershell
cd backend
npm install
npm run test:coverage
```

Cubre:
- **40 casos** en `financiero.test.js`: 30 casos de exactitud decimal `NUMERIC(12,2)` (0 errores de centavos), inventario `RN-04`, utilidad `RN-02`, estados automáticos `RN-05` y excepciones `RN-03`.
- **5 casos** en `seguridadPDF.test.js`: validación estricta MIME/extensión/cabecera `%PDF-`/tamaño `<= 10 MB`, anti-path-traversal, detección de alteración de 1 byte por `SHA-256` (`RNF-01`) y generación de Recibo PDF secuencial (`RF-20`).
- **7 casos** en `rbacIntegracion.test.js`: 10 solicitudes anónimas (`401`), acceso cruzado entre propietarios (`403`), delegación de contratos del Asistente (`403` vs permitido), bloqueo de escritura en mes cerrado (`409`) y verificación de fronteras I2 (`501`).
