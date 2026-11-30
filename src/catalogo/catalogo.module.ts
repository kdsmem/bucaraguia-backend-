import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lugar } from '../entities/lugar.entity.js';
import { Categoria } from '../entities/categoria.entity.js';
import { Evento } from '../entities/evento.entity.js';
import { Favorito } from '../entities/favorito.entity.js';
import { Itinerario } from '../entities/itinerario.entity.js';
import { Usuario } from '../entities/usuario.entity.js';
import { CatalogoService } from './catalogo.service.js';
import { SeedService } from './seed.service.js';
import { LugaresController } from './lugares.controller.js';
import { CategoriasController } from './categorias.controller.js';
import { EventosController } from './eventos.controller.js';
import { FavoritosController } from './favoritos.controller.js';
import { ItinerariosController } from './itinerarios.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lugar, Categoria, Evento, Favorito, Itinerario, Usuario]),
  ],
  controllers: [
    LugaresController,
    CategoriasController,
    EventosController,
    FavoritosController,
    ItinerariosController,
  ],
  providers: [CatalogoService, SeedService],
})
export class CatalogModule {}
