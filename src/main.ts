import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    })
  )

  const config = new DocumentBuilder()
      .setTitle('User Activity Tracking API')
      .setDescription('Technical test backend untuk User Activity Tracking System')
      .setVersion('1.0')
      .addTag('Auth', 'Authentication endpoints')
      .addTag('Clients', 'Client registration')
      .addTag('Logs', 'API hit logging')
      .addTag('Usage', 'Usage statistics')
      .addBearerAuth(  // Untuk JWT
        { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', name: 'JWT', description: 'Enter JWT token' },
        'JWT-auth',
      )
      .addApiKey(      // Untuk X-API-Key
        { type: 'apiKey', name: 'X-API-Key', in: 'header', description: 'Client API Key' },
        'X-API-Key',
      )
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
  
  await app.listen(3000);
}
bootstrap();
