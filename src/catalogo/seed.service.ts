import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity.js';
import { Lugar } from '../entities/lugar.entity.js';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(Categoria) private readonly categoriaRepository: Repository<Categoria>,
    @InjectRepository(Lugar) private readonly lugarRepository: Repository<Lugar>,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      if ((await this.categoriaRepository.count()) > 0) {
        return;
      }

      const categorias = [
        { nombre: 'Parques', slug: 'parques', descripcion: 'Espacios verdes y de aire libre en Bucaramanga.', icono: 'tree', orden: 1 },
        { nombre: 'Gastronomia', slug: 'gastronomia', descripcion: 'Gastronomia local y restaurantes.', icono: 'fork', orden: 2 },
        { nombre: 'Cultura', slug: 'cultura', descripcion: 'Sitios culturales y patrimoniales.', icono: 'building', orden: 3 },
        { nombre: 'Naturaleza', slug: 'naturaleza', descripcion: 'Naturaleza y rutas al aire libre.', icono: 'mountain', orden: 4 },
        { nombre: 'Aventura', slug: 'aventura', descripcion: 'Aventura y actividades.', icono: 'mountain', orden: 5 },
      ];

      const savedCategorias: Categoria[] = [];
      for (const categoria of categorias) {
        savedCategorias.push(await this.categoriaRepository.save(this.categoriaRepository.create(categoria)));
      }

      const lugares: Array<Record<string, unknown>> = [
        {
          nombre: 'Parque de Bucaramanga',
          slug: 'parque-de-bucaramanga',
          zona: 'Bucaramanga',
          descripcion: 'Espacio para caminar, descansar y conocer la ciudad.',
          imagen: null,
          address: 'Direccion por confirmar',
          schedule: 'Consultar antes de visitar',
          latitude: 7.1193,
          longitude: -73.1227,
          valoracion: 0,
          activo: true,
          categoria: savedCategorias[0],
        },
        {
          nombre: 'Parque de los Pinos',
          slug: 'parque-de-los-pinos',
          zona: 'Bucaramanga',
          descripcion: 'Parque con areas de esparcimiento.',
          imagen: null,
          address: 'Direccion por confirmar',
          schedule: 'Consultar antes de visitar',
          latitude: 7.12,
          longitude: -73.13,
          valoracion: 0,
          activo: true,
          categoria: savedCategorias[0],
        },
        {
          nombre: 'Centro Historico de Bucaramanga',
          slug: 'centro-historico-de-bucaramanga',
          zona: 'Bucaramanga',
          descripcion: 'Zona cultural y patrimonial.',
          imagen: null,
          address: 'Direccion por confirmar',
          schedule: 'Consultar antes de visitar',
          latitude: 7.12,
          longitude: -73.12,
          valoracion: 0,
          activo: true,
          categoria: savedCategorias[2],
        },
      ];

      for (const lugar of lugares) {
        const saved = await this.lugarRepository.save(this.lugarRepository.create(lugar));
        if (saved?.id) {
          await this.lugarRepository.update(
            { id: saved.id },
            { categoria: { id: (lugar['categoria'] as Categoria)?.id ?? savedCategorias[0].id } },
          );
        }
      }

      this.logger.log('Seed de catalogo completado');
    } catch (error) {
      this.logger.error('Error en el seed del catalogo: ' + (error instanceof Error ? error.message : String(error)));
    }
  }
}
