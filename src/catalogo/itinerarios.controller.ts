import { Controller, Get, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('itinerarios')
export class ItinerariosController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findByUsuario(@Query('usuarioId') usuarioId: string) {
    return this.catalogoService.findItinerarios(Number(usuarioId));
  }
}
