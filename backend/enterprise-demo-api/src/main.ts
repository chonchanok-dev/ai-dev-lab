import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('AI Dev Lab API')
    .setDescription('NestJS + Claude Code Demo')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);

  console.log(
    `🚀 Application running at http://localhost:${process.env.PORT ?? 3000}`,
  );

  console.log(
    `📚 Swagger running at http://localhost:${process.env.PORT ?? 3000}/api`,
  );
}

bootstrap().catch(console.error);
