import { Controller, Get } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('eventos')
export class EventosController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findAll() {
    return this.catalogoService.findEventos();
  }
}
