import * as typeorm from 'typeorm';
import { Categoria } from './categoria.entity.js';
import { Evento } from './evento.entity.js';
import { Favorito } from './favorito.entity.js';
import { Itinerario } from './itinerario.entity.js';

@typeorm.Entity('lugares')
export class Lugar {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column()
  nombre: string;

  @typeorm.Column({ unique: true })
  slug: string;

  @typeorm.Column()
  zona: string;

  @typeorm.Column()
  descripcion: string;

  @typeorm.Column({ nullable: true })
  imagen: string;

  @typeorm.Column({ nullable: true })
  address: string;

  @typeorm.Column({ nullable: true })
  schedule: string;

  @typeorm.Column({ nullable: true })
  telefono: string;

  @typeorm.Column({ nullable: true })
  sitio_web: string;

  @typeorm.Column({ nullable: true })
  precio: string;

  @typeorm.Column({ nullable: true, type: 'double precision' })
  latitude: number;

  @typeorm.Column({ nullable: true, type: 'double precision' })
  longitude: number;

  @typeorm.Column({ nullable: true, type: 'double precision', default: 0 })
  valoracion: number;

  @typeorm.Column({ default: true })
  activo: boolean;

  @typeorm.CreateDateColumn()
  created_at: Date;

  @typeorm.ManyToOne(() => Categoria, (categoria) => categoria.lugares, { nullable: true })
  @typeorm.JoinColumn({ name: 'id_categoria' })
  categoria: typeorm.Relation<Categoria>;

  @typeorm.OneToMany(() => Evento, (evento) => evento.lugar)
  eventos: typeorm.Relation<Evento[]>;

  @typeorm.OneToMany(() => Favorito, (favorito) => favorito.lugar)
  favoritos: typeorm.Relation<Favorito[]>;

  @typeorm.OneToMany(() => Itinerario, (itinerario) => itinerario.lugares)
  itinerarios: typeorm.Relation<Itinerario[]>;
}
