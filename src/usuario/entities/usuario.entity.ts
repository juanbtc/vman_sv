import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from "typeorm";


/*
la definicion en la base de datos

CREATE TABLE `usuario` (
	`codusu` VARCHAR(30) NOT NULL COLLATE 'utf8mb3_spanish_ci',
	`name` VARCHAR(40) NOT NULL COLLATE 'utf8mb3_spanish_ci',
	`username` VARCHAR(30) NOT NULL COLLATE 'utf8mb3_spanish_ci',
	`password` VARCHAR(100) NOT NULL COLLATE 'utf8mb3_spanish_ci',
	`number` VARCHAR(20) NULL DEFAULT NULL COLLATE 'utf8mb3_spanish_ci',
	`tipo` VARCHAR(20) NOT NULL DEFAULT 'vendedor' COLLATE 'utf8mb3_spanish_ci',
	`region` VARCHAR(20) NOT NULL DEFAULT '' COLLATE 'utf8mb3_spanish_ci',
	`grupo1` VARCHAR(20) NOT NULL DEFAULT '' COLLATE 'utf8mb3_spanish_ci',
	`ck` INT(11) NOT NULL DEFAULT '0',
	`estado` TINYINT(1) NOT NULL,
	`promotor` VARCHAR(10) NULL DEFAULT NULL COLLATE 'utf8mb3_spanish_ci',
	`created_at` DATETIME NOT NULL,
	`updated_at` DATETIME NOT NULL,
	PRIMARY KEY (`codusu`) USING BTREE,
	UNIQUE INDEX `codusu` (`codusu`) USING BTREE,
	UNIQUE INDEX `username` (`username`) USING BTREE,
	UNIQUE INDEX `promotor` (`promotor`) USING BTREE
)
*/

@Entity({ name: 'usuario' })
export class Usuario {
   @PrimaryColumn({ type: 'varchar', length: 30 })
   codusu!: string;

   @Column({ type: 'varchar', length: 40 })
   name!: string;

   @Index('username', { unique: true })
   @Column({ type: 'varchar', length: 30, unique: true })
   username!: string;

   @Column({ type: 'varchar', length: 100 })
   password!: string;

   @Column({ type: 'varchar', length: 20, nullable: true })
   number?: string | null;

   @Column({ type: 'varchar', length: 20, default: 'vendedor' })
   tipo!: string;

   @Column({ type: 'varchar', length: 20, default: '' })
   region!: string;

   @Column({ type: 'varchar', length: 20, default: '' })
   grupo1!: string;

   @Column({ type: 'int', default: 0 })
   ck!: number;

   @Column({ type: 'tinyint', width: 1 })
   estado!: boolean;

   @Index('promotor', { unique: true })
   @Column({ type: 'varchar', length: 10, nullable: true, unique: true })
   promotor?: string | null;

   @CreateDateColumn({ type: 'datetime', name: 'created_at' })
   created_at!: Date;

   @UpdateDateColumn({ type: 'datetime', name: 'updated_at' })
   updated_at!: Date;
}
