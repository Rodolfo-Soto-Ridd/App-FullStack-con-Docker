#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🚀 Task Manager - Setup Script"
echo "================================"
echo ""

# Check if Docker is installed
echo -n "Verificando Docker... "
if ! command -v docker &> /dev/null; then
    echo -e "${RED}✗${NC}"
    echo -e "${RED}Docker no está instalado.${NC}"
    echo ""
    echo "Instálalo desde: https://www.docker.com/products/docker-desktop"
    exit 1
else
    echo -e "${GREEN}✓${NC}"
fi

# Check if Docker Compose is installed
echo -n "Verificando Docker Compose... "
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}✗${NC}"
    echo -e "${RED}Docker Compose no está instalado.${NC}"
    exit 1
else
    echo -e "${GREEN}✓${NC}"
fi

# Check if Docker daemon is running
echo -n "Verificando Docker daemon... "
if ! docker info &> /dev/null; then
    echo -e "${RED}✗${NC}"
    echo -e "${RED}Docker daemon no está corriendo.${NC}"
    echo "Inicia Docker Desktop o el servicio de Docker."
    exit 1
else
    echo -e "${GREEN}✓${NC}"
fi

echo ""
echo "================================"
echo "Todo listo para comenzar! ✨"
echo "================================"
echo ""

# Ask user which mode to run
echo "¿Qué modo deseas ejecutar?"
echo "1) Desarrollo (docker-compose.yml)"
echo "2) Producción (docker-compose.prod.yml)"
echo "3) Solo verificar (no iniciar)"
read -p "Selecciona una opción (1-3): " choice

case $choice in
    1)
        echo ""
        echo -e "${YELLOW}Iniciando en modo desarrollo...${NC}"
        echo ""
        docker-compose up --build
        ;;
    2)
        echo ""
        echo -e "${YELLOW}Iniciando en modo producción...${NC}"
        echo ""
        docker-compose -f docker-compose.prod.yml up --build -d
        echo ""
        echo -e "${GREEN}Aplicación iniciada en modo producción!${NC}"
        echo ""
        echo "Accede a:"
        echo "  Frontend: http://localhost:80"
        echo "  API: http://localhost:4000"
        echo ""
        echo "Para ver logs: docker-compose -f docker-compose.prod.yml logs -f"
        echo "Para detener: docker-compose -f docker-compose.prod.yml down"
        ;;
    3)
        echo ""
        echo -e "${GREEN}Verificación completada. No se inició ningún servicio.${NC}"
        ;;
    *)
        echo ""
        echo -e "${RED}Opción inválida.${NC}"
        exit 1
        ;;
esac
