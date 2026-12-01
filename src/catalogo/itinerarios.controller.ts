import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('itinerarios')
export class ItinerariosController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findByUsuario(@Query('usuarioId') usuarioId: string) {
    return this.catalogoService.findItinerarios(Number(usuarioId));
  }

  @Post()
  create(
    @Body()
    body: { usuarioId: number; nombre: string; descripcion?: string; fecha?: string },
  ) {
    return this.catalogoService.createItinerario(
      Number(body.usuarioId),
      body.nombre,
      body.descripcion,
      body.fecha,
    );
  }

  @Post(':id/lugares')
  addLugar(
    @Param('id') id: string,
    @Body() body: { usuarioId: number; lugarId: number },
  ) {
    return this.catalogoService.addLugarToItinerario(
      Number(id),
      Number(body.lugarId),
      Number(body.usuarioId),
    );
  }
}
