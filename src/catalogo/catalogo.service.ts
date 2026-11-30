import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Lugar } from '../entities/lugar.entity.js';
import { Categoria } from '../entities/categoria.entity.js';
import { Evento } from '../entities/evento.entity.js';
import { Favorito } from '../entities/favorito.entity.js';
import { Itinerario } from '../entities/itinerario.entity.js';

@Injectable()
export class CatalogoService {
  constructor(
    @InjectRepository(Lugar)
    private readonly lugarRepository: Repository<Lugar>,
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
    @InjectRepository(Evento)
    private readonly eventoRepository: Repository<Evento>,
    @InjectRepository(Favorito)
    private readonly favoritoRepository: Repository<Favorito>,
    @InjectRepository(Itinerario)
    private readonly itinerarioRepository: Repository<Itinerario>,
  ) {}

  async findAllLugares(query?: { categoriaId?: number; zona?: string; search?: string }) {
    const where: Record<string, unknown> = {};
    if (query?.categoriaId) {
      where['categoria'] = { id: query.categoriaId };
    }
    if (query?.zona) {
      where['zona'] = query.zona;
    }
    if (query?.search) {
      where['nombre'] = Like(`%${query.search}%`);
    }
    return this.lugarRepository.find({ where, relations: { categoria: true } });
  }

  async findLugarById(id: number) {
    const lugar = await this.lugarRepository.findOne({
      where: { id, activo: true },
      relations: { categoria: true, eventos: true, favoritos: true },
    });
    if (!lugar) {
      throw new NotFoundException(`No se encontro el lugar con id ${id}`);
    }
    return lugar;
  }

  async findCategorias() {
    return this.categoriaRepository.find({ relations: { lugares: true } });
  }

  async findEventos() {
    return this.eventoRepository.find({ relations: { lugar: true } });
  }

  async findFavoritos(usuarioId: number) {
    return this.favoritoRepository.find({
      where: { usuario: { id: usuarioId } },
      relations: { lugar: true },
    });
  }

  async findItinerarios(usuarioId: number) {
    return this.itinerarioRepository.find({
      where: { usuario: { id: usuarioId }, activo: true },
      relations: { lugares: true },
    });
  }
}
