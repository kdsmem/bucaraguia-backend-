import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Usuario } from '../entities/usuario.entity.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  findAll() {
    return this.usuarioRepository.find();
  }

  async login(correo: string, contrasena: string) {
    const user = await this.usuarioRepository.findOne({
      where: { email: correo },
    });
    if (!user) {
      return null;
    }
    const passwordIsValid = await bcrypt.compare(contrasena, user.password_hash);
    if (!passwordIsValid) {
      return null;
    }
    const token = await this.jwtService.signAsync({ sub: user.id, email: user.email });
    return {
      id_usuario: user.id,
      nombre: user.email,
      correo: user.email,
      token,
    };
  }
}
