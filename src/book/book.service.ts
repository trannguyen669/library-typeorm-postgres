import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Author } from '../author/entities/author.entity';
import { Tag } from '../tag/entities/tag.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { Book } from './entities/book.entity';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,

    @InjectRepository(Author)
    private readonly authorRepo: Repository<Author>,

    @InjectRepository(Tag)
    private readonly tagRepo: Repository<Tag>,
  ) {}

  async create(dto: CreateBookDto) {
    const author = await this.authorRepo.findOneBy({ id: dto.authorId });

    if (!author) {
      throw new NotFoundException('author not found');
    }

    const tagIds = [...new Set(dto.tagIds)];
    const tags = await this.tagRepo.findBy({
      id: In(tagIds),
    });

    if (tags.length !== tagIds.length) {
      throw new NotFoundException('tag not found');
    }

    const book = this.bookRepo.create({
      title: dto.title,
      publishedYear: dto.publishedYear ?? null,
      author,
      tags,
    });

    return this.bookRepo.save(book);
  }

  async findByTag(tagName: string) {
    const books = await this.bookRepo
      .createQueryBuilder('book')
      .innerJoinAndSelect('book.tags', 'tag')
      .where('tag.name = :n', { n: tagName })
      .getMany();

    return books;
  }
}
