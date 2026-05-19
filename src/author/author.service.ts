import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsRelations, Repository } from 'typeorm';
import { CreateAuthorDto } from './dto/create-author.dto';
import { Author } from './entities/author.entity';

@Injectable()
export class AuthorService {
  constructor(
    @InjectRepository(Author)
    private readonly authorRepo: Repository<Author>,
  ) {}

  async create(dto: CreateAuthorDto) {
    const author = this.authorRepo.create({
      name: dto.name,
      bio: dto.bio ?? null,
    });

    return this.authorRepo.save(author);
  }

  async findById(id: string, options?: { relations?: FindOptionsRelations<Author> }) {
    const author = await this.authorRepo.findOne({
      where: { id },
      relations: options?.relations,
    });

    if (!author) {
      throw new NotFoundException('author not found');
    }

    return author;
  }

  async remove(id: string) {
    const result = await this.authorRepo.delete(id);

    if (!result.affected) {
      throw new NotFoundException('author not found');
    }

    return { deleted: true };
  }
}
