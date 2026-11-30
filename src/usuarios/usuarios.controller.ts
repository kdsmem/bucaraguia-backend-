import { Body, Controller, Get, HttpException, HttpStatus, Post } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  findAll() {
    return this.usuariosService.findAll();
  }

  @Post('login')
  async login(@Body() body: { correo: string; contrasena: string }) {
    const usuario = await this.usuariosService.login(body.correo, body.contrasena);
    if (!usuario) {
      throw new HttpException('Credenciales inválidas', HttpStatus.UNAUTHORIZED);
    }
    return usuario;
  }
}