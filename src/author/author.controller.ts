import { Body, Controller, Delete, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAuthorDto } from './dto/create-author.dto';
import { Author } from './entities/author.entity';
import { AuthorService } from './author.service';

@Controller('authors')
export class AuthorController {
  constructor(
    private readonly authorService: AuthorService,

    @InjectRepository(Author)
    private readonly authorRepo: Repository<Author>,
  ) {}

  @Post()
  create(@Body() dto: CreateAuthorDto) {
    return this.authorService.create(dto);
  }

  @Get(':id/books')
  async getBooks(@Param('id') id: string) {
    const author = await this.authorRepo.findOne({
      where: { id },
      relations: ['books'],
    });

    if (!author) {
      throw new NotFoundException('author not found');
    }

    return author;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authorService.remove(id);
  }
}
