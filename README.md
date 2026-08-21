# SecureApp 

React (frontend) + Express (backend) + MySQL (contenedor).

## Estructura

```
secapp/
├── docker-compose.yml
├── backend/
│   ├── server.js
│   ├── init.sql
│   ├── package.json
│   └── Dockerfile
└── frontend/
    ├── src/ (App.jsx, main.jsx, index.css)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── Dockerfile
```

## Cómo correrlo

1. Descomprime el zip completo en una carpeta o clona el repo.
2. Abre PowerShell **dentro de la carpeta `secapp`** (donde está `docker-compose.yml`):
   ```powershell
   cd secapp
   docker compose up --build
   ```
3. Abre:
   - Frontend: http://localhost:5174
   - Backend: http://localhost:4001

Para resetear todo:
```powershell
docker compose down -v
docker compose up --build
```