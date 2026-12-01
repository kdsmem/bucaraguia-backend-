import * as typeorm from 'typeorm';
import { Usuario } from './usuario.entity.js';
import { Lugar } from './lugar.entity.js';

@typeorm.Entity('favoritos')
@typeorm.Unique(['usuario', 'lugar'])
export class Favorito {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.ManyToOne(() => Usuario, (usuario) => usuario.favoritos)
  @typeorm.JoinColumn({ name: 'id_usuario' })
  usuario: typeorm.Relation<Usuario>;

  @typeorm.ManyToOne(() => Lugar, (lugar) => lugar.favoritos)
  @typeorm.JoinColumn({ name: 'id_lugar' })
  lugar: typeorm.Relation<Lugar>;

  @typeorm.CreateDateColumn()
  created_at: Date;
}
