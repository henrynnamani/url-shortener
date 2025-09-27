import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('url')
export class Url {
  @PrimaryGeneratedColumn('increment')
  id: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  url: string;

  @Column({
    type: 'varchar',
    nullable: false,
    unique: true,
  })
  shortCode: string;

  @Column({
    type: 'decimal',
    default: 0,
  })
  accessCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
