import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthorController } from './author.controller';
import { AuthorService } from './author.service';
import { Author } from './entities/author.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Author])],//No giúp AuthorService inject được Repository<Author>
  controllers: [AuthorController],
  providers: [AuthorService],
})
export class AuthorModule {}