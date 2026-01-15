# 🚀 Task Manager - Full Stack Docker Application

Una aplicación completa de gestión de tareas construida con React, Node.js, PostgreSQL y Redis, completamente dockerizada.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Arquitectura](#arquitectura)
- [Scripts Disponibles](#scripts-disponibles)
- [Troubleshooting](#troubleshooting)

## ✨ Características

### Frontend (React)
- ⚛️ React 18 con Hooks
- 🎨 Diseño moderno y responsive
- 📊 Estadísticas en tiempo real
- 🔄 Comunicación asíncrona con API

### Backend (Node.js + Express)
- 🔐 API RESTful segura
- 🗄️ PostgreSQL para persistencia
- ⚡ Redis para caché
- 🏥 Health checks integrados
- 🔒 Helmet para seguridad

### Infraestructura
- 🐳 Docker multi-stage builds
- 📦 Docker Compose para orquestación
- 🔄 Hot reload en desarrollo
- 🚀 Optimizado para producción
- 📡 Nginx como reverse proxy

## 📦 Requisitos Previos

### Instalar Docker y Docker Compose

#### macOS
```bash
brew install docker docker-compose
# O descarga Docker Desktop desde https://www.docker.com/products/docker-desktop
```

#### Ubuntu/Debian
```bash
sudo apt-get update
sudo apt-get install docker.io docker-compose
sudo systemctl start docker
sudo systemctl enable docker
```

#### Verificar instalación
```bash
docker --version
docker-compose --version
```

## 🚀 Instalación

1. **Clonar o copiar el proyecto**
```bash
# Si estás usando este proyecto desde Visual Studio Code,
# simplemente abre la carpeta en VSCode
```

2. **Verificar estructura del proyecto**
```
task-manager-app/
├── docker-compose.yml
├── docker-compose.prod.yml
├── Dockerfile
├── nginx.conf
├── package.json
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── api/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   └── healthcheck.js
└── nginx/
    └── nginx-prod.conf
```

## 🎮 Uso

### Modo Desarrollo

```bash
# Construir e iniciar todos los servicios
docker-compose up --build

# O en segundo plano
docker-compose up -d --build
```

La aplicación estará disponible en:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:4000
- **Health Check**: http://localhost:4000/api/health

### Modo Producción

```bash
# Iniciar en modo producción
docker-compose -f docker-compose.prod.yml up -d --build
```

La aplicación estará disponible en:
- **Frontend**: http://localhost:80
- **API**: http://localhost:4000

### Detener la aplicación

```bash
# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ elimina datos)
docker-compose down -v
```

## 🏗️ Arquitectura

```
┌─────────────────┐
│   Navegador     │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Nginx (80)     │  ← Frontend React
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  API (4000)     │  ← Backend Node.js + Express
└────┬──────┬─────┘
     │      │
     ↓      ↓
┌─────────┐ ┌──────────┐
│ Postgres│ │  Redis   │
│  (5432) │ │  (6379)  │
└─────────┘ └──────────┘
```

### Servicios

1. **Frontend**: React app servida por Nginx
2. **API**: Express server con endpoints RESTful
3. **Database**: PostgreSQL para datos persistentes
4. **Cache**: Redis para mejorar rendimiento
5. **Nginx**: Reverse proxy (solo en producción)

## 📜 Scripts Disponibles

### Frontend
```bash
# Construir imagen Docker
npm run docker:build

# Ejecutar contenedor
npm run docker:run

# Desarrollo con Docker Compose
npm run docker:dev

# Producción con Docker Compose
npm run docker:prod

# Detener contenedores
npm run docker:stop

# Limpiar sistema Docker
npm run docker:clean
```

### Docker Compose
```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f api
docker-compose logs -f frontend

# Reiniciar un servicio
docker-compose restart api

# Ejecutar comando en contenedor
docker-compose exec api sh
docker-compose exec db psql -U user -d app

# Ver estado de contenedores
docker-compose ps

# Ver uso de recursos
docker stats
```

## 🔧 Troubleshooting

### Problema: Los contenedores no inician

**Solución:**
```bash
# Ver logs detallados
docker-compose logs

# Reconstruir sin caché
docker-compose build --no-cache
docker-compose up
```

### Problema: Puerto ya en uso

**Solución:**
```bash
# Encontrar proceso usando el puerto
lsof -i :3000
lsof -i :4000

# Matar proceso
kill -9 <PID>

# O cambiar puerto en docker-compose.yml
```

### Problema: Error de conexión a base de datos

**Solución:**
```bash
# Verificar que PostgreSQL esté corriendo
docker-compose ps

# Reiniciar servicio de base de datos
docker-compose restart db

# Ver logs de PostgreSQL
docker-compose logs db
```

### Problema: Datos no persisten

**Solución:**
```bash
# Verificar volúmenes
docker volume ls

# Crear volúmenes manualmente si es necesario
docker volume create postgres_data
docker volume create redis_data
```

### Limpiar todo y empezar de nuevo

```bash
# ⚠️ ADVERTENCIA: Esto eliminará todos los datos
docker-compose down -v
docker system prune -af
docker-compose up --build
```

## 🧪 Testing

### Probar API manualmente

```bash
# Health check
curl http://localhost:4000/api/health

# Obtener todas las tareas
curl http://localhost:4000/api/tasks

# Crear nueva tarea
curl -X POST http://localhost:4000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Mi primera tarea"}'

# Actualizar tarea
curl -X PUT http://localhost:4000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Eliminar tarea
curl -X DELETE http://localhost:4000/api/tasks/1
```

## 📊 Monitoreo

### Ver estadísticas de contenedores
```bash
docker stats
```

### Ver logs en tiempo real
```bash
docker-compose logs -f --tail=100
```

### Acceder a PostgreSQL
```bash
docker-compose exec db psql -U user -d app

# Comandos útiles en psql:
# \dt - listar tablas
# \d tasks - describir tabla tasks
# SELECT * FROM tasks; - ver todas las tareas
# \q - salir
```

### Acceder a Redis
```bash
docker-compose exec redis redis-cli

# Comandos útiles en redis-cli:
# KEYS * - listar todas las keys
# GET tasks:all - ver caché de tareas
# FLUSHALL - limpiar toda la caché
# quit - salir
```

## 🔒 Seguridad en Producción

Antes de desplegar en producción, asegúrate de:

1. **Cambiar contraseñas**: Actualiza las contraseñas en `docker-compose.prod.yml`
2. **Usar HTTPS**: Configura certificados SSL
3. **Variables de entorno**: Usa archivos `.env` para secretos
4. **Limitar recursos**: Ajusta límites de CPU y memoria
5. **Firewall**: Restringe acceso a puertos

## 📝 Variables de Entorno

Puedes crear un archivo `.env` para configurar:

```env
# Backend
NODE_ENV=production
PORT=4000
DATABASE_URL=postgresql://user:password@db:5432/app
REDIS_URL=redis://redis:6379

# Database
POSTGRES_DB=app
POSTGRES_USER=user
POSTGRES_PASSWORD=your_secure_password

# Redis
REDIS_PASSWORD=your_redis_password
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Creado con ❤️ usando Docker, React, Node.js, PostgreSQL y Redis.

---

**¡Feliz Coding! 🚀**
