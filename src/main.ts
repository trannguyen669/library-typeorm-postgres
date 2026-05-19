import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,// chỉ nhận field có trong DTO
      forbidNonWhitelisted: true,//gửi dư field thì báo 400
      transform: true,//tự transform dữ liệu request theo DTO
    }),
  );

  await app.listen(3000);
}
bootstrap();