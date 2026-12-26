import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Konfigurasi Validation Pipe Global
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
    }),
  );

  // Hanya untuk pengujian timeout: tunda setiap response sebesar SIMULATE_DELAY_MS.
  // Contoh: SIMULATE_DELAY_MS=5000 npm run start:dev
  const delayMs = Number(process.env.SIMULATE_DELAY_MS ?? 0);
  if (delayMs > 0) {
    app.use((_req: unknown, _res: unknown, next: () => void) =>
      setTimeout(next, delayMs),
    );
    console.log(`[PENGUJIAN] Setiap request ditunda ${delayMs} ms`);
  }

  await app.listen(3001);
  console.log('User Service running on http://localhost:3001');
}
bootstrap();
