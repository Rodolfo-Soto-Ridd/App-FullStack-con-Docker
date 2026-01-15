# 🚀 Guía de Inicio Rápido - Task Manager

## Para ejecutar en Visual Studio Code

### 1. Abrir el proyecto en VSCode
```bash
# Navega a la carpeta del proyecto
cd task-manager-app

# Abre en VSCode
code .
```

### 2. Verificar Docker
Abre una terminal en VSCode (Terminal → New Terminal) y ejecuta:
```bash
docker --version
docker-compose --version
```

### 3. Iniciar la aplicación
En la terminal de VSCode, ejecuta:
```bash
# Construir e iniciar todos los servicios
docker-compose up --build
```

Espera a que aparezcan los mensajes:
- ✅ Database initialized
- ✅ Redis connected
- 🚀 Server running on port 4000

### 4. Acceder a la aplicación
Abre tu navegador en:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:4000/api/health

### 5. Detener la aplicación
Presiona `Ctrl + C` en la terminal, luego:
```bash
docker-compose down
```

## Comandos más útiles

```bash
# Ver logs en tiempo real
docker-compose logs -f

# Reiniciar un servicio
docker-compose restart api

# Ver contenedores corriendo
docker-compose ps

# Acceder a la base de datos
docker-compose exec db psql -U user -d app

# Limpiar todo
docker-compose down -v
```

## ¿Problemas?

### Puerto ocupado
Si el puerto 3000 o 4000 está ocupado:
```bash
# En macOS/Linux
lsof -i :3000
kill -9 <PID>

# O cambia el puerto en docker-compose.yml
```

### Reconstruir desde cero
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

### Ver errores detallados
```bash
docker-compose logs api
docker-compose logs frontend
docker-compose logs db
```

## Estructura del proyecto

```
task-manager-app/
├── docker-compose.yml     ← Configuración principal
├── Dockerfile            ← Build del frontend
├── package.json          ← Dependencias frontend
├── src/                  ← Código React
│   ├── App.js
│   └── index.js
└── api/                  ← Backend
    ├── Dockerfile
    ├── server.js
    └── package.json
```

¡Listo! Ya puedes empezar a usar la aplicación. 🎉
