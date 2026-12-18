# Mini-core de comisiones de ventas

Aplicación web MVC que **filtra las ventas por un rango de fechas y calcula la comisión de cada vendedor** según reglas guardadas en la base de datos.

| | |
|---|---|
| **Aplicación en línea**: | https://mini-core-comisiones-rjcu.onrender.com/ |
| **Video explicativo** | https://www.youtube.com/watch?v=qcQwdsvSUu0 |
| **Materia** | Ingeniería Web (ISWZ3101), UDLA, período 202710 |

> La aplicación usa el plan gratuito de Render: si nadie la ha visitado en un rato, la primera carga puede tardar cerca de un minuto.

![Comisiones de noviembre de 2026](docs/comisiones.png)

## Qué hace

1. El usuario elige una fecha **desde** y una fecha **hasta**.
2. El servidor valida el rango y busca solo las ventas de esos días.
3. Cada venta se multiplica por el porcentaje de su regla.
4. La pantalla muestra, por vendedor, la cantidad de ventas, el total vendido y la comisión. **Ver detalle** abre las ventas que forman cada total.

También permite registrar ventas, vendedores y reglas para probar el cálculo con datos nuevos.

## Modelo de datos

```mermaid
erDiagram
  VENDEDORES ||--o{ VENTAS : realiza
  REGLAS     ||--o{ VENTAS : "se aplica a"
  VENDEDORES {
    int     id PK
    varchar nombre
    varchar correo UK
  }
  VENTAS {
    int     id PK
    int     vendedor_id FK
    int     regla_id FK
    date    fecha
    numeric monto
  }
  REGLAS {
    int     id PK
    varchar nombre
    numeric monto_minimo UK
    numeric porcentaje
  }
```

### Reglas de comisión iniciales

| Regla | Ventas desde | Comisión |
|---|---:|---:|
| Básica | $0 | 5 % |
| Media | $500 | 8 % |
| Alta | $1.000 | 10 % |
| Premium | $2.000 | 15 % |

Cada venta recibe la regla con el monto mínimo más alto que alcanza. La asigna el servidor; el usuario nunca la elige.

**Ejemplo:** en noviembre de 2026, Ana Torres vendió $400 (5 %), $800 (8 %) y $1.500 (10 %). Su comisión es 20 + 64 + 150 = **$234**.

## Arquitectura MVC

```mermaid
flowchart LR
  V["Vista<br/>React"] -->|"GET /api/comisiones"| R["Rutas"]
  R --> C["Controlador<br/>Express"]
  C -->|"1. filtrar"| M["Modelo<br/>SQL"]
  M --> B[("PostgreSQL")]
  C -->|"2. calcular"| S["Servicio<br/>reglas de negocio"]
  C -->|"JSON"| V
```

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Modelo | `server/src/models` | Consultas SQL. Única capa que habla con la base |
| Vista | `client/src` | Pantallas en React. No calcula comisiones |
| Controlador | `server/src/controllers` | Recibe la petición, coordina y responde |
| Servicio | `server/src/services` | Cálculo de la comisión y validaciones |

Archivos clave: [`ventaModel.js`](server/src/models/ventaModel.js) (filtro), [`comisiones.js`](server/src/services/comisiones.js) (cálculo) y [`comisionController.js`](server/src/controllers/comisionController.js) (coordinación).

## Tecnologías

React 19 · Vite 7 · SASS · Node.js · Express 5 · PostgreSQL (Neon) · Render

## Instalación local

Requisitos: Node.js 20.19 o superior y una base PostgreSQL en [Neon](https://neon.com) (el plan gratuito alcanza).

```bash
git clone https://github.com/16adrian/mini-core-comisiones.git
cd mini-core-comisiones
npm install
npm run configurar   # pide la conexión de Neon y la guarda en .env
npm run db:crear     # crea las 3 tablas con datos de ejemplo (borra lo anterior)
npm run dev:server   # terminal 1: API en http://localhost:4000
npm run dev:client   # terminal 2: vista en http://localhost:5173
```

Pruebas automáticas del cálculo y las validaciones:

```bash
npm test
```

## API

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/comisiones?desde=2026-11-01&hasta=2026-11-30` | Comisión por vendedor en el rango |
| GET, POST | `/api/ventas` | Listar y registrar ventas |
| DELETE | `/api/ventas/:id` | Eliminar una venta |
| GET, POST | `/api/vendedores` | Listar y registrar vendedores |
| DELETE | `/api/vendedores/:id` | Eliminar un vendedor sin ventas |
| GET, POST | `/api/reglas` | Listar y crear reglas |
| PATCH | `/api/reglas/:id` | Cambiar el porcentaje de una regla |

## Despliegue en Render

Un solo Web Service entrega la API y la vista compilada. El archivo [`render.yaml`](render.yaml) ya trae la configuración; solo falta la conexión a la base.

| Campo | Valor |
|---|---|
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `npm start` |
| Variable de entorno | `DATABASE_URL` |

## Documentación y tutoriales

- [Express](https://expressjs.com/) · [React en español](https://es.react.dev/learn) · [PostgreSQL](https://www.postgresql.org/docs/) · [Driver de Neon](https://neon.com/docs/serverless/serverless-driver) · [MVC en MDN](https://developer.mozilla.org/en-US/docs/Glossary/MVC)
- Video: [Node.js y Express desde cero, freeCodeCamp en español](https://www.youtube.com/watch?v=1hpc70_OoAg)
- Video: [React desde cero, freeCodeCamp en español](https://www.youtube.com/watch?v=6Jfk8ic3KVk)
- Videos: [Node.js y Express, con un capítulo de MVC, Dave Gray](https://www.youtube.com/playlist?list=PL0Zuz27SZ-6PFkIxaJ6Xx_X46avTM1aYw)

## Contacto

Adrián Morales Quilumba · adrian.morales.quilumba@udla.edu.ec
