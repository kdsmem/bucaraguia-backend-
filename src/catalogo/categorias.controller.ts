import { Controller, Get } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findAll() {
    return this.catalogoService.findCategorias();
  }
}
