import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('favoritos')
export class FavoritosController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findByUsuario(@Query('usuarioId') usuarioId: string) {
    return this.catalogoService.findFavoritos(Number(usuarioId));
  }

  @Post()
  add(@Body() body: { usuarioId: number; lugarId: number }) {
    return this.catalogoService.addFavorito(Number(body.usuarioId), Number(body.lugarId));
  }

  @Delete()
  remove(@Query('usuarioId') usuarioId: string, @Query('lugarId') lugarId: string) {
    return this.catalogoService.removeFavorito(Number(usuarioId), Number(lugarId));
  }
}
