import { MigrationInterface, QueryRunner } from "typeorm";

export class AddBookPublishedYear1779206015549 implements MigrationInterface {
    name = 'AddBookPublishedYear1779206015549'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "books" ADD "published_year" integer`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "books" DROP COLUMN "published_year"`);
    }

}
