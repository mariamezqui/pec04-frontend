# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



#### 
# PEC 04 · Frontend React

Interfaz en React + Vite + Tailwind CSS que consume la API REST de la PEC 3 (Node, Express, MongoDB Atlas). Los datos vienen de MongoDB a través de la API.

- **Frontend desplegado:** https://pec04-frontend.vercel.app/
- **Repositorio frontend:** https://github.com/mariamezqui/pec04-frontend
- **Repositorio backend (PEC 3):** https://github.com/mariamezqui/pec03-api
- **API desplegada:** https://pec03-api.vercel.app/api/projects

## Instalación y ejecución

### Frontend

```bash
git clone https://github.com/mariamezqui/pec04-frontend.git
cd pec04-frontend
npm install
cp .env.example .env     # en PowerShell: copy .env.example .env
npm run dev
```

Se abre en `http://localhost:5173`.

### Backend (opcional, para ejecutarlo en local)

```bash
git clone https://github.com/mariamezqui/pec03-api.git
cd pec03-api
npm install
cp .env.example .env     # y pon tu MONGODB_URI real
npm run dev
```

## Variables de entorno

| Variable | Dónde | Descripción |
|---|---|---|
| `VITE_API_URL` | frontend | URL base de la API (acaba en `/api`) |
| `MONGODB_URI` | backend | Cadena de conexión de MongoDB Atlas |
| `PORT` | backend | Puerto local (3000 por defecto) |

## Endpoints usados

| Método | Ruta | Uso en la interfaz |
|---|---|---|
| GET | `/api/projects` | Listado de proyectos |
| POST | `/api/projects` | Formulario de creación |
| DELETE | `/api/projects/:id` | Botón eliminar |
| PUT | `/api/projects/:id` | Disponible en `services/api.js` |

## Estructura

```
src/
├── components/   ProjectCard.jsx, ProjectForm.jsx
├── pages/        ProjectsPage.jsx
├── services/     api.js
├── App.jsx
└── main.jsx
```

## Flujo de la aplicación

```mermaid
flowchart LR
    U["Usuario"] --> P["ProjectsPage"]
    P -->|useEffect al cargar| S["services/api.js"]
    P --> F["ProjectForm"]
    P --> C["ProjectCard"]
    F -->|onSubmit| P
    P -->|"POST / DELETE"| S
    S -->|"fetch con VITE_API_URL"| A["API REST (Vercel)"]
    A --> M[("MongoDB Atlas")]
    M --> A
    A -->|JSON| S
    S -->|"setProjects"| P
```
