# 🎯 Guía de Visual Studio Code

## Configuración inicial

### 1. Instalar extensiones recomendadas

Cuando abras el proyecto en VSCode, te aparecerá una notificación para instalar las extensiones recomendadas. Haz clic en "Instalar todas".

O instálalas manualmente:
- Docker (ms-azuretools.vscode-docker)
- Prettier (esbenp.prettier-vscode)
- ESLint (dbaeumer.vscode-eslint)
- ES7+ React/Redux/React-Native snippets (dsznajder.es7-react-js-snippets)

### 2. Abrir terminal integrada

Presiona:
- **macOS**: `Cmd + J` o `Ctrl + ñ`
- **Windows/Linux**: `Ctrl + J` o `Ctrl + ñ`

O usa el menú: `Terminal → New Terminal`

## Ejecutar la aplicación desde VSCode

### Opción 1: Usando tareas predefinidas

Presiona `Cmd + Shift + P` (macOS) o `Ctrl + Shift + P` (Windows/Linux) y escribe "Run Task".

Selecciona una de estas tareas:
- **Docker: Build & Start** - Construye e inicia (recomendado la primera vez)
- **Docker: Start (Development)** - Inicia sin reconstruir
- **Docker: Start (Production)** - Inicia en modo producción
- **Docker: Stop** - Detiene todos los servicios
- **Docker: View Logs** - Ver logs en tiempo real
- **Docker: Clean All** - Limpia todo (elimina datos)

### Opción 2: Desde la terminal

```bash
# Iniciar aplicación
docker-compose up --build

# Detener (Ctrl + C, luego:)
docker-compose down
```

### Opción 3: Usando extensión de Docker

1. Haz clic en el ícono de Docker en la barra lateral izquierda
2. Busca el archivo `docker-compose.yml`
3. Haz clic derecho → "Compose Up"

## Atajos útiles de VSCode

| Atajo | Acción |
|-------|--------|
| `Cmd/Ctrl + P` | Buscar archivo |
| `Cmd/Ctrl + Shift + P` | Paleta de comandos |
| `Cmd/Ctrl + B` | Mostrar/ocultar barra lateral |
| `Cmd/Ctrl + J` | Mostrar/ocultar terminal |
| `Cmd/Ctrl + Shift + F` | Buscar en todos los archivos |
| `Cmd/Ctrl + ,` | Abrir configuración |

## Estructura del proyecto en VSCode

```
TASK-MANAGER-APP/
├── 📁 .vscode/              ← Configuración de VSCode
│   ├── tasks.json          ← Tareas predefinidas
│   ├── settings.json       ← Configuración del editor
│   └── extensions.json     ← Extensiones recomendadas
├── 📁 api/                  ← Backend (Node.js)
│   ├── 🐳 Dockerfile
│   ├── server.js           ← Servidor Express
│   ├── healthcheck.js
│   └── package.json
├── 📁 src/                  ← Frontend (React)
│   ├── App.js              ← Componente principal
│   ├── App.css
│   ├── index.js
│   └── index.css
├── 📁 public/
│   └── index.html
├── 📁 nginx/
│   └── nginx-prod.conf
├── 🐳 Dockerfile            ← Build del frontend
├── 🐳 docker-compose.yml    ← Desarrollo
├── 🐳 docker-compose.prod.yml ← Producción
├── 📝 README.md
├── 📝 QUICKSTART.md
└── 📝 VSCODE.md            ← Este archivo
```

## Depuración con VSCode

### Ver logs de Docker

1. Abre la extensión de Docker (ícono en la barra lateral)
2. Expande "Containers"
3. Haz clic derecho en un contenedor → "View Logs"

### Inspeccionar contenedores

1. En la extensión de Docker, ve a "Containers"
2. Haz clic derecho en un contenedor:
   - **Attach Shell** - Acceder al contenedor
   - **Inspect** - Ver configuración
   - **View Logs** - Ver logs
   - **Restart** - Reiniciar

### Acceder a PostgreSQL desde VSCode

Instala la extensión "PostgreSQL" y conéctate:
- Host: localhost
- Port: 5432
- Database: app
- User: user
- Password: secure_password

## Terminal integrada útil

### Comandos frecuentes

```bash
# Ver estado de contenedores
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Logs de un servicio específico
docker-compose logs -f api
docker-compose logs -f frontend

# Reiniciar un servicio
docker-compose restart api

# Reconstruir un servicio específico
docker-compose build api
docker-compose up -d api

# Acceder a un contenedor
docker-compose exec api sh
docker-compose exec db psql -U user -d app

# Ver uso de recursos
docker stats

# Limpiar todo
docker-compose down -v
docker system prune -af
```

## Snippets útiles para React

Escribe estos atajos y presiona `Tab`:

- `rafce` - React Arrow Function Component Export
- `useState` - Importar useState
- `useEffect` - Importar useEffect
- `imp` - Import

## Formateo automático

El código se formateará automáticamente al guardar gracias a Prettier.

Para formatear manualmente:
- **macOS**: `Cmd + Shift + I`
- **Windows/Linux**: `Ctrl + Shift + I`

## Problemas comunes en VSCode

### El terminal no reconoce comandos de Docker

**Solución**: Reinicia VSCode después de instalar Docker.

### Los cambios no se reflejan

**Solución**:
```bash
# Reconstruir contenedores
docker-compose build --no-cache
docker-compose up
```

### Extensión de Docker no muestra contenedores

**Solución**: Verifica que Docker Desktop esté corriendo y reinicia VSCode.

## Consejos de productividad

1. **Usa la paleta de comandos** (`Cmd/Ctrl + Shift + P`) para todo
2. **Aprende los atajos** para navegar más rápido
3. **Usa múltiples terminales** para ver logs de diferentes servicios
4. **Crea snippets personalizados** para código que uses frecuentemente
5. **Usa Git integrado** para control de versiones (ícono en la barra lateral)

## Recursos adicionales

- [VSCode Docs](https://code.visualstudio.com/docs)
- [Docker Extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-docker)
- [React Snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets)

---

¡Feliz coding en VSCode! 🚀
