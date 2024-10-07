/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { envs } from './config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { JwtAuthGuard } from './auth/jwt-auth.guard';

async function bootstrap() {
  const logger = new Logger('Main');

  const app = await NestFactory.create(AppModule);
  const reflector = app.get(Reflector);

  app.enableCors({ origin: "*", methods: "GET,HEAD,PUT,PATCH,POST,DELETE", });

  app.useGlobalGuards(new JwtAuthGuard(reflector));

  const config = new DocumentBuilder()
    .setTitle('API Hydrovolt')
    .setVersion('1.0')
    .addTag('endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config); 
  
  SwaggerModule.setup('api', app, document);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  app.setGlobalPrefix('api');

  await app.listen(envs.port);
  logger.log(`Server is running on http://localhost:${envs.port}`);
}
bootstrap();
