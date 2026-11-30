import { Controller, Get, Param, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service.js';

@Controller('lugares')
export class LugaresController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  findAll(@Query('categoriaId') categoriaId?: string, @Query('zona') zona?: string, @Query('search') search?: string) {
    return this.catalogoService.findAllLugares({
      categoriaId: categoriaId ? Number(categoriaId) : undefined,
      zona,
      search,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.catalogoService.findLugarById(Number(id));
  }
}
