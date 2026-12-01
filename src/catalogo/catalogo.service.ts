import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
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
      order: { created_at: 'DESC' },
    });
  }

  async addFavorito(usuarioId: number, lugarId: number) {
    if (!usuarioId || !lugarId) {
      throw new BadRequestException('usuarioId y lugarId son requeridos');
    }
    const lugar = await this.lugarRepository.findOne({ where: { id: lugarId } });
    if (!lugar) {
      throw new NotFoundException(`No se encontro el lugar con id ${lugarId}`);
    }
    const existing = await this.favoritoRepository.findOne({
      where: { usuario: { id: usuarioId }, lugar: { id: lugarId } },
      relations: { lugar: true },
    });
    if (existing) {
      return existing;
    }
    const favorito = this.favoritoRepository.create({
      usuario: { id: usuarioId } as any,
      lugar: { id: lugarId } as any,
    });
    const saved = await this.favoritoRepository.save(favorito);
    return this.favoritoRepository.findOne({
      where: { id: saved.id },
      relations: { lugar: true },
    });
  }

  async removeFavorito(usuarioId: number, lugarId: number) {
    const favorito = await this.favoritoRepository.findOne({
      where: { usuario: { id: usuarioId }, lugar: { id: lugarId } },
    });
    if (!favorito) {
      return { removed: false };
    }
    await this.favoritoRepository.remove(favorito);
    return { removed: true };
  }

  async createItinerario(usuarioId: number, nombre: string, descripcion?: string, fecha?: string) {
    if (!usuarioId || !nombre?.trim()) {
      throw new BadRequestException('usuarioId y nombre son requeridos');
    }
    const itinerario = this.itinerarioRepository.create({
      nombre: nombre.trim(),
      descripcion: descripcion?.trim() || undefined,
      fecha: fecha ? new Date(fecha) : undefined,
      usuario: { id: usuarioId } as any,
      lugares: [],
    });
    const saved = await this.itinerarioRepository.save(itinerario);
    return this.itinerarioRepository.findOne({
      where: { id: saved.id },
      relations: { lugares: true },
    });
  }

  async addLugarToItinerario(itinerarioId: number, lugarId: number, usuarioId: number) {
    const itinerario = await this.itinerarioRepository.findOne({
      where: { id: itinerarioId, usuario: { id: usuarioId }, activo: true },
      relations: { lugares: true },
    });
    if (!itinerario) {
      throw new NotFoundException(`No se encontro el itinerario con id ${itinerarioId}`);
    }
    const lugar = await this.lugarRepository.findOne({ where: { id: lugarId } });
    if (!lugar) {
      throw new NotFoundException(`No se encontro el lugar con id ${lugarId}`);
    }
    const yaExiste = itinerario.lugares?.some((l) => l.id === lugarId);
    if (!yaExiste) {
      itinerario.lugares = [...(itinerario.lugares || []), lugar];
      await this.itinerarioRepository.save(itinerario);
    }
    return this.itinerarioRepository.findOne({
      where: { id: itinerarioId },
      relations: { lugares: true },
    });
  }
}
