import * as typeorm from 'typeorm';
import { Lugar } from './lugar.entity.js';

@typeorm.Entity('eventos')
export class Evento {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column()
  nombre: string;

  @typeorm.Column({ nullable: true })
  descripcion: string;

  @typeorm.Column({ nullable: true })
  fecha_inicio: Date;

  @typeorm.Column({ nullable: true })
  fecha_fin: Date;

  @typeorm.Column({ nullable: true })
  estado: string;

  @typeorm.ManyToOne(() => Lugar, (lugar) => lugar.eventos, { nullable: true })
  @typeorm.JoinColumn({ name: 'id_lugar' })
  lugar: typeorm.Relation<Lugar>;
}
