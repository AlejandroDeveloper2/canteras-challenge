# Canteras Challenge API

Este proyecto es una API robusta y escalable construida con NestJS para gestionar clientes y envíos, integrando mensajería asíncrona con RabbitMQ y siguiendo principios de Arquitectura Hexagonal.

## 🚀 Levantamiento del Proyecto

### Requisitos Previos

- Node.js (v20+ recomendado)
- Docker y Docker Compose
- Git

### Pasos para Local (Sin Docker para la App)

1. **Clonación del Repositorio:**

   ```bash
   git clone https://github.com/tu-usuario/canteras-challenge.git
   cd canteras-challenge
   ```

2. **Configuración de Variables de Entorno:**
   Crea un archivo `.env` en la raíz del proyecto basándote en la siguiente configuración:

   ```env
   PORT=8080
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=shipment_db
   RABBITMQ_URL=amqp://guest:guest@localhost:5672
   RABBITMQ_URI=amqp://guest:guest@localhost:5672
   RABBITMQ_EXCHANGE=shipments
   PORT=8080
   ```

3. **Instalación de Dependencias:**

   ```bash
   npm install
   ```

4. **Levantar Servicios de Infraestructura (DB y RabbitMQ):**
   Puedes usar docker-compose solo para la base de datos y el broker:

   ```bash
   docker-compose up postgres rabbitmq -d
   ```

5. **Iniciar la Aplicación:**
   ```bash
   npm run start:dev
   ```

### Pasos con Docker (Full Stack)

1. **Clonación del Repositorio:**

   ```bash
   git clone https://github.com/tu-usuario/canteras-challenge.git
   cd canteras-challenge
   ```

2. **Levantar todo el entorno:**
   Docker Compose se encargará de construir la imagen de la API y levantar PostgreSQL y RabbitMQ.
   ```bash
   docker-compose up --build
   ```
   La API estará disponible en `http://localhost:8080`.

---

## 📖 Documentación (Swagger)

Una vez que el proyecto esté corriendo, puedes acceder a la documentación interactiva de la API en:

- **URL:** [http://localhost:8080/api/docs](http://localhost:8080/api/docs)

Aquí podrás probar todos los endpoints disponibles para Clientes y Envíos.

---

## 🏗️ Arquitectura y Patrones de Diseño

El proyecto utiliza una **Arquitectura Hexagonal (Puertos y Adaptadores)** organizada de forma modular:

- **Arquitectura Modular:** Cada dominio (customers, shipments, notifications) está encapsulado en su propio módulo de NestJS, facilitando el mantenimiento y la separación de responsabilidades.
- **Arquitectura Hexagonal:**
  - **Dominio:** Contiene las entidades y las interfaces (ports) que definen el contrato de negocio, totalmente agnóstico de la tecnología.
  - **Aplicación:** Implementa los Casos de Uso que orquestan la lógica de negocio.
  - **Infraestructura:** Contiene las implementaciones técnicas (adapters) como TypeORM para persistencia y RabbitMQ para mensajería.
- **Mensajería Asíncrona:** Se utiliza **RabbitMQ** para la comunicación entre servicios (ej. auditoría y notificaciones de envíos), asegurando el desacoplamiento y la tolerancia a fallos.

### Patrones de Diseño Usados:

- **Strategy:** Utilizado en el cálculo de estrategias de envío.
- **Factory:** Para la creación dinámica de estrategias basadas en el tipo de envío.
- **Repository:** Para abstraer la lógica de acceso a datos.
- **Mapper:** Para transformar datos entre las capas de infraestructura (schemas) y dominio (entities).
- **Dependency Injection:** Provisto nativamente por NestJS para desacoplar componentes.

---

## 🛠️ Justificación del Stack Tecnológico

La elección de las tecnologías se basa en los siguientes pilares:

- **NestJS & TypeScript:** Se eligió por la familiaridad personal con el framework, lo que permite un desarrollo ágil sin sacrificar la calidad. TypeScript aporta seguridad de tipos, reduciendo errores en tiempo de ejecución y mejorando la experiencia de desarrollo.
- **Arquitectura Hexagonal:** Se implementó para garantizar que el núcleo del negocio esté protegido de cambios externos (DB, APIs externas, Brokers), facilitando la escalabilidad a largo plazo y la realización de pruebas unitarias.
- **RabbitMQ:** Elegido por su robustez y confiabilidad en el manejo de colas de mensajería, permitiendo que el sistema procese tareas pesadas o notificaciones de forma asíncrona sin bloquear el flujo principal de la API.
- **Escalabilidad y Robustez:** El stack actual permite que el proyecto crezca de manera organizada, pudiendo separar los módulos en microservicios independientes en el futuro si la demanda lo requiere.

---
