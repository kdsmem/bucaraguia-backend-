import * as typeorm from 'typeorm';
import { Lugar } from './lugar.entity.js';

@typeorm.Entity('categorias')
export class Categoria {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column()
  nombre: string;

  @typeorm.Column({ unique: true })
  slug: string;

  @typeorm.Column({ nullable: true })
  descripcion: string;

  @typeorm.Column({ nullable: true })
  icono: string;

  @typeorm.Column({ default: 0 })
  orden: number;

  @typeorm.OneToMany(() => Lugar, (lugar) => lugar.categoria)
  lugares: typeorm.Relation<Lugar[]>;
}
