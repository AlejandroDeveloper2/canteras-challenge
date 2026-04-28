Dominio del reto
Tu API administra clientes (Customer) que envían y reciben paquetes (Shipment). Cada envío se despacha bajo una de cuatro modalidades con reglas propias.

Entidades principales
Customer

id (UUID), name, email (único), password (hasheado), role (ADMIN | SENDER), isActive, timestamps.
Shipment

id (UUID), senderId, recipientId, declaredValue (decimal), shippingCost (decimal, calculado por la estrategia), type, status, metadata (JSON), timestamps.
type: STANDARD | EXPRESS | INTERNATIONAL | THIRD_PARTY_CARRIER.
status: PENDING | DELIVERED | IN_CUSTOMS | FAILED.
Reglas de negocio por modalidad (Strategy)
Tipo Costo (shippingCost) Estado final Validaciones específicas
STANDARD 0.1 % de declaredValue, mínimo $5 000 DELIVERED inmediato senderId != recipientId; metadata.weightKg <= 20
EXPRESS $15 000 fijo DELIVERED inmediato metadata.weightKg <= 5; declaredValue <= 3 000 000
INTERNATIONAL $50 000 + 2 % de declaredValue IN_CUSTOMS (queda pendiente de aduana) metadata.destinationCountry y metadata.customsDeclaration obligatorios; declaredValue <= 50 000 000
THIRD_PARTY_CARRIER 5 % de declaredValue DELIVERED inmediato metadata.carrierName y metadata.externalTrackingId obligatorios
Reglas comunes: declaredValue > 0, ambos clientes deben existir y estar activos, senderId != recipientId.

Eventos a publicar (Observer)
Cuando un envío termina de procesarse, el use case publica al broker un evento en el topic correspondiente al estado:

shipment.dispatched → status DELIVERED
shipment.in_customs → status IN_CUSTOMS
shipment.failed → status FAILED
Dos consumers independientes deben suscribirse a esos topics:

NotificationsConsumer: simula envío de notificación (console.log estructurado).
AuditConsumer: registra la traza de auditoría (topic, offset, shipmentId, timestamp).
El payload del evento incluye como mínimo: shipmentId, senderId, recipientId, declaredValue, shippingCost, type, status, timestamp.

3. Endpoints mínimos
   POST /api/customers crear cliente
   GET /api/customers listar
   GET /api/customers/:id por id
   PATCH /api/customers/:id actualizar (name, role)
   DELETE /api/customers/:id desactivar (soft delete)

POST /api/shipments crear envío (ejecuta Strategy + publica evento)
GET /api/shipments/:id por id
GET /api/shipments/customer/:id envíos enviados o recibidos por el cliente
Códigos esperados: 201 en creación, 200 en lectura/actualización, 204 en delete, 400 validación, 404 no encontrado, 409 conflicto (p.ej. email duplicado).

4. Requisitos técnicos obligatorios
   Arquitectura
   Hexagonal por módulo: cada módulo (customers, shipments, shared/events, notifications) con carpetas domain/, application/, infrastructure/.
   El dominio no puede importar clases del ORM, del cliente del broker, ni de HTTP.
   Los contratos (ports/interfaces) viven en domain/ports; sus implementaciones en infrastructure/.
   Patrones
   Strategy: un ShippingStrategyPort con validate(), calculateCost() y execute(). Una clase por cada tipo (4 en total). El use case no debe contener un switch/if que instancie estrategias; usa un Map / registro / factory para seleccionarla.
   Observer: port EventPublisher + adapter del broker que elijas (Kafka, RabbitMQ, Redis Streams, NATS). Dos consumers suscritos a los mismos topics demostrando el desacople.
   Persistencia
   ORM real contra BD real (PostgreSQL, MySQL o MongoDB). Nada de in-memory.
   Mapper pattern: la entidad del ORM es distinta del modelo de dominio. Un Mapper convierte en ambos sentidos.
   metadata se guarda como JSON/JSONB.
   API
   DTOs con validación declarativa (class-validator, Jakarta Validation, FluentValidation, etc.).
   Excepciones de dominio custom mapeadas a códigos HTTP (ShipmentNotFoundException → 404, InvalidShipmentException → 400, EmailAlreadyExistsException → 409).
   Swagger / OpenAPI publicado en /api/docs con schemas de request y response. Este es el único add-on obligatorio respecto al bank-api de referencia.

Contenedores
docker-compose.yml que levante al menos BD y broker. La app puede correr en host.
Variables sensibles en .env, no hardcodeadas.
