import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1779197011530 implements MigrationInterface {
    name = 'InitSchema1779197011530'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "authors" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "bio" text, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_d2ed02fabd9b52847ccb85e6b88" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "books" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "author_id" uuid NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_f3f2f25a099d24e12545b70b022" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tags" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, CONSTRAINT "UQ_d90243459a697eadb8ad56e9092" UNIQUE ("name"), CONSTRAINT "PK_e7dc17249a1148a1970748eda99" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "book_tags" ("booksId" uuid NOT NULL, "tagsId" uuid NOT NULL, CONSTRAINT "PK_859e6cb40504f0ea9edf795ff77" PRIMARY KEY ("booksId", "tagsId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_629a993448fe8b8605877a8158" ON "book_tags" ("booksId") `);
        await queryRunner.query(`CREATE INDEX "IDX_a5763bb3f3f6792d7356f69d66" ON "book_tags" ("tagsId") `);
        await queryRunner.query(`ALTER TABLE "books" ADD CONSTRAINT "FK_1056dbee4616479f7d562c562df" FOREIGN KEY ("author_id") REFERENCES "authors"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "book_tags" ADD CONSTRAINT "FK_629a993448fe8b8605877a81589" FOREIGN KEY ("booksId") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "book_tags" ADD CONSTRAINT "FK_a5763bb3f3f6792d7356f69d661" FOREIGN KEY ("tagsId") REFERENCES "tags"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "book_tags" DROP CONSTRAINT "FK_a5763bb3f3f6792d7356f69d661"`);
        await queryRunner.query(`ALTER TABLE "book_tags" DROP CONSTRAINT "FK_629a993448fe8b8605877a81589"`);
        await queryRunner.query(`ALTER TABLE "books" DROP CONSTRAINT "FK_1056dbee4616479f7d562c562df"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a5763bb3f3f6792d7356f69d66"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_629a993448fe8b8605877a8158"`);
        await queryRunner.query(`DROP TABLE "book_tags"`);
        await queryRunner.query(`DROP TABLE "tags"`);
        await queryRunner.query(`DROP TABLE "books"`);
        await queryRunner.query(`DROP TABLE "authors"`);
    }

}
