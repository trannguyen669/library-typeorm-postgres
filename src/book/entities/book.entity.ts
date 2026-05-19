import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Author } from '../../author/entities/author.entity';
import { Tag } from '../../tag/entities/tag.entity';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ name: 'published_year', type: 'int', nullable: true })
  publishedYear!: number | null;

  @ManyToOne(() => Author, (a) => a.books, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'author_id' })
  author: Author;

  @Column({ name: 'author_id' })
  authorId: string;

  @ManyToMany(() => Tag, (t) => t.books, { cascade: true })
  @JoinTable({ name: 'book_tags' })
  tags: Tag[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
