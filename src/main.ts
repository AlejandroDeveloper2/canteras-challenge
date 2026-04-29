import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  console.log('🚀 [1] Iniciando bootstrap...');
  const app = await NestFactory.create(AppModule);
  console.log('✅ [2] AppModule creado correctamente');
  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Canteras Challenge API')
    .setDescription('API for managing customers and shipments')
    .setVersion('1.0')
    .addTag('customers')
    .addTag('shipments')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');

  const url = await app.getUrl();
  console.log(`Application is running on: ${url}`);
  console.log(`API V1 available at: ${url}/api/v1`);
  console.log(`Swagger documentation is available at: ${url}/api/docs`);
}

void bootstrap();
