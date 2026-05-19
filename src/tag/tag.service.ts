import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTagDto } from './dto/create-tag.dto';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagRepo: Repository<Tag>,
  ) {}

  async create(dto: CreateTagDto) {
    const existed = await this.tagRepo.findOneBy({
      name: dto.name,
    });

    if (existed) {
      throw new ConflictException('tag name already exists');
    }

    const tag = this.tagRepo.create({
      name: dto.name,
    });

    return this.tagRepo.save(tag);
  }
}