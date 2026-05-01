import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Habilita o acesso do frontend
  await app.listen(3001); // Muda para 3001 para não conflitar com o Next.js
  console.log('Servidor rodando em: http://localhost:3001');
}
bootstrap();
