# Sabores del Valle

SPA desarrollada con Vue 3 + Vite para un emprendimiento gastronómico local. Permite visualizar el menú, ver el detalle de cada plato, registrar pedidos y administrar platos/pedidos mediante una API REST.

## Requisitos
- Node.js 18+
- npm

## Instalación
```bash
npm install
```

## Ejecución local
En una terminal, levantar la API REST (JSON Server):
```bash
npm run api
```
La API queda disponible en `http://localhost:3000`.

En otra terminal, levantar la aplicación:
```bash
npm run dev
```
La app queda disponible en la URL que indique Vite (por defecto `http://localhost:5173`).

## Build de producción
```bash
npm run build
npm run preview
```

## API REST (endpoints)
Base URL: `http://localhost:3000` (configurable con `VITE_API_URL`).

### Platos (`/platos`)
| Método | Ruta | Descripción | Ejemplo body |
|---|---|---|---|
| GET | `/platos` | Lista todos los platos | - |
| GET | `/platos/:id` | Obtiene un plato | - |
| POST | `/platos` | Crea un plato | `{"nombre":"Sopaipillas","categoria":"Entradas","precio":1500,"descripcion":"...","imagen":"https://...","disponible":true}` |
| PUT | `/platos/:id` | Actualiza un plato | (objeto completo del plato) |
| DELETE | `/platos/:id` | Elimina un plato | - |

### Pedidos (`/pedidos`)
| Método | Ruta | Descripción | Ejemplo body |
|---|---|---|---|
| GET | `/pedidos` | Lista todos los pedidos | - |
| POST | `/pedidos` | Crea un pedido | `{"cliente":"Ana","telefono":"987654321","platoId":"1","platoNombre":"Cazuela","cantidad":2,"nota":"","estado":"pendiente"}` |
| PUT | `/pedidos/:id` | Actualiza un pedido | (objeto completo del pedido) |
| DELETE | `/pedidos/:id` | Elimina un pedido | - |

## Tecnologías
- Vue 3 (Composition API) + Vite
- Vue Router
- Axios
- JSON Server (API REST simulada)

## Estructura
- `src/views/` vistas (Inicio, Menú, Detalle, Pedido, Admin)
- `src/components/` componentes reutilizables (NavBar, Footer, PlatoCard, LoadingState)
- `src/services/api.js` cliente Axios y funciones CRUD
- `src/router/index.js` rutas
- `db.json` base de datos de JSON Server
