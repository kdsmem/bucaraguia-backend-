import * as typeorm from 'typeorm';
import { rolpersonal } from './rol-personal.entity.js';
import { Favorito } from './favorito.entity.js';
import { Itinerario } from './itinerario.entity.js';

@typeorm.Entity('users')
export class Usuario {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column({ nullable: true })
  nombre: string;

  @typeorm.Column()
  email: string;

  @typeorm.Column()
  password_hash: string;

  @typeorm.CreateDateColumn()
  created_at: Date;

  @typeorm.OneToMany(() => rolpersonal, (rol) => rol.usuario)
  roles: typeorm.Relation<rolpersonal[]>;

  @typeorm.OneToMany(() => Favorito, (favorito) => favorito.usuario)
  favoritos: typeorm.Relation<Favorito[]>;

  @typeorm.OneToMany(() => Itinerario, (itinerario) => itinerario.usuario)
  itinerarios: typeorm.Relation<Itinerario[]>;
}
