# Sistema de Gestión de Pólizas de Seguros

Sistema distribuido completo para la emisión y administración de pólizas de seguros, desarrollado con microservicios.

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│                           Puerto: 3000                           │
└─────────────────────────────────────────────────────────────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        ▼                         ▼                         ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ Cliente Svc   │       │ PlanSeguro    │       │ Poliza Svc    │
│ Puerto: 8081  │       │ Puerto: 8082  │       │ Puerto: 8083  │
└───────────────┘       └───────────────┘       └───────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐       ┌───────────────────────────────────────┐
│  PostgreSQL   │       │              MySQL                     │
│  (Clientes)   │       │  (Planes de Seguro y Pólizas)         │
└───────────────┘       └───────────────────────────────────────┘
```

## 🛠️ Tecnologías

| Componente | Tecnología |
|------------|------------|
| Backend | Java 17, Spring Boot 3.2.2 |
| Frontend | React 18, React Router |
| Base de Datos | PostgreSQL 15, MySQL 8.0 |
| Contenedores | Docker, Docker Compose |
| Orquestación | Kubernetes |

## 📋 Modelo de Datos

### Cliente (PostgreSQL)
- `id`: Long (PK, Auto-generated)
- `nombres`: String
- `identificacion`: String (Unique)
- `email`: String (Unique)
- `telefono`: String

### PlanSeguro (MySQL)
- `id`: Long (PK, Auto-generated)
- `nombre`: String
- `tipo`: Enum (VIDA, AUTO, SALUD)
- `primaBase`: BigDecimal
- `coberturaMax`: BigDecimal

### Poliza (MySQL)
- `id`: Long (PK, Auto-generated)
- `numeroPoliza`: String (Unique)
- `fechaInicio`: LocalDate
- `fechaFin`: LocalDate
- `primaMensual`: BigDecimal
- `estado`: Enum (ACTIVA, CANCELADA)
- `clienteId`: Long (FK → Cliente)
- `planSeguroId`: Long (FK → PlanSeguro)

## 🚀 Ejecución Local con Docker Compose

### Prerrequisitos
- Docker y Docker Compose instalados
- Puertos 3000, 3306, 5432, 8081, 8082, 8083 disponibles

### Pasos

1. **Clonar el repositorio**
```bash
git clone <url-repositorio>
cd Examen3
```

2. **Construir y ejecutar todos los servicios**
```bash
docker-compose up --build
```

3. **Acceder a la aplicación**
- Frontend: http://localhost:3000
- API Clientes: http://localhost:8081/api/clientes
- API Planes: http://localhost:8082/api/planes
- API Pólizas: http://localhost:8083/api/polizas

4. **Detener los servicios**
```bash
docker-compose down
```

## ☸️ Despliegue en Kubernetes

### Prerrequisitos
- Minikube o cluster de Kubernetes configurado
- kubectl instalado

### Pasos

1. **Construir imágenes Docker** (en Minikube)
```bash
# Usar el Docker daemon de Minikube
eval $(minikube docker-env)

# Construir imágenes
docker build -t cliente-service:latest ./cliente-service
docker build -t planseguro-service:latest ./planseguro-service
docker build -t poliza-service:latest ./poliza-service
docker build -t frontend:latest ./frontend
```

2. **Aplicar manifiestos de Kubernetes**
```bash
kubectl apply -f k8s/
```

3. **Verificar el estado de los pods**
```bash
kubectl get pods -n seguros-system
```

4. **Verificar los servicios**
```bash
kubectl get services -n seguros-system
```

5. **Acceder al frontend**
```bash
# Obtener URL del frontend
minikube service frontend -n seguros-system --url
```

O acceder directamente a través del NodePort: `http://<minikube-ip>:30080`

## 📡 API Endpoints

### Clientes API (Puerto 8081)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/clientes` | Listar todos los clientes |
| GET | `/api/clientes/{id}` | Obtener cliente por ID |
| POST | `/api/clientes` | Crear nuevo cliente |
| PUT | `/api/clientes/{id}` | Actualizar cliente |
| DELETE | `/api/clientes/{id}` | Eliminar cliente |

### Planes API (Puerto 8082)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/planes` | Listar todos los planes |
| GET | `/api/planes/{id}` | Obtener plan por ID |
| GET | `/api/planes/tipo/{tipo}` | Filtrar por tipo (VIDA/AUTO/SALUD) |
| POST | `/api/planes` | Crear nuevo plan |
| PUT | `/api/planes/{id}` | Actualizar plan |
| DELETE | `/api/planes/{id}` | Eliminar plan |

### Pólizas API (Puerto 8083)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/polizas` | Listar todas las pólizas |
| GET | `/api/polizas/{id}` | Obtener póliza por ID |
| GET | `/api/polizas/cliente/{clienteId}` | Pólizas por cliente |
| POST | `/api/polizas` | Emitir nueva póliza |
| PUT | `/api/polizas/{id}` | Actualizar póliza |
| DELETE | `/api/polizas/{id}` | Eliminar póliza |

## 🧪 Ejemplos de Uso (cURL)

### Crear un Cliente
```bash
curl -X POST http://localhost:8081/api/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan Pérez",
    "identificacion": "1234567890",
    "email": "juan@email.com",
    "telefono": "3001234567"
  }'
```

### Crear un Plan de Seguro
```bash
curl -X POST http://localhost:8082/api/planes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Plan Vida Premium",
    "tipo": "VIDA",
    "primaBase": 150000,
    "coberturaMax": 500000000
  }'
```

### Emitir una Póliza
```bash
curl -X POST http://localhost:8083/api/polizas \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPoliza": "POL-2024-00001",
    "fechaInicio": "2024-01-01",
    "fechaFin": "2025-01-01",
    "primaMensual": 150000,
    "estado": "ACTIVA",
    "clienteId": 1,
    "planSeguroId": 1
  }'
```

## 📁 Estructura del Proyecto

```
Examen3/
├── cliente-service/          # Microservicio de Clientes (PostgreSQL)
│   ├── src/main/java/...
│   ├── Dockerfile
│   └── pom.xml
├── planseguro-service/       # Microservicio de Planes (MySQL)
│   ├── src/main/java/...
│   ├── Dockerfile
│   └── pom.xml
├── poliza-service/           # Microservicio de Pólizas (MySQL)
│   ├── src/main/java/...
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                 # Aplicación React
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── k8s/                      # Manifiestos de Kubernetes
│   ├── 00-namespace-secrets.yaml
│   ├── 01-postgres.yaml
│   ├── 02-mysql.yaml
│   ├── 03-cliente-service.yaml
│   ├── 04-planseguro-service.yaml
│   ├── 05-poliza-service.yaml
│   └── 06-frontend.yaml
├── docker-compose.yml
├── init-mysql.sql
└── README.md
```

## 👨‍💻 Autor

Desarrollado como parte del examen de Sistemas Distribuidos.

## 📄 Licencia

Este proyecto es de uso académico.
