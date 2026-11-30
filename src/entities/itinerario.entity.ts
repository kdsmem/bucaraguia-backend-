import * as typeorm from 'typeorm';
import { Usuario } from './usuario.entity.js';
import { Lugar } from './lugar.entity.js';

@typeorm.Entity('itinerarios')
export class Itinerario {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column()
  nombre: string;

  @typeorm.Column({ nullable: true })
  descripcion: string;

  @typeorm.Column({ nullable: true })
  fecha: Date;

  @typeorm.Column({ default: true })
  activo: boolean;

  @typeorm.CreateDateColumn()
  created_at: Date;

  @typeorm.ManyToOne(() => Usuario, (usuario) => usuario.itinerarios)
  @typeorm.JoinColumn({ name: 'id_usuario' })
  usuario: typeorm.Relation<Usuario>;

  @typeorm.ManyToMany(() => Lugar, (lugar) => lugar.itinerarios)
  @typeorm.JoinTable({ name: 'itinerario_lugares' })
  lugares: typeorm.Relation<Lugar[]>;
}
