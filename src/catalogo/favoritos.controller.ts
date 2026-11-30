import { Controller, Get, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('favoritos')
export class FavoritosController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findByUsuario(@Query('usuarioId') usuarioId: string) {
    return this.catalogoService.findFavoritos(Number(usuarioId));
  }
}
