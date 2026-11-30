import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usuarioRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const passwordIsValid = await bcrypt.compare(password, user.password_hash);
    if (!passwordIsValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const token = await this.jwtService.signAsync(
      { sub: user.id, email: user.email },
      { secret: process.env.JWT_SECRET || 'Kevin123' },
    );
    return {
      token,
      user: {
        id_usuario: user.id,
        nombre: user.nombre ?? user.email,
        email: user.email,
      },
    };
  }

  async register(email: string, password: string, nombre?: string) {
    const existingUser = await this.usuarioRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new UnauthorizedException('El correo ya se encuentra registrado');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.usuarioRepository.create({
      email,
      password_hash: passwordHash,
      nombre: nombre ?? email,
    });
    const savedUser = await this.usuarioRepository.save(user);
    const token = await this.jwtService.signAsync(
      { sub: savedUser.id, email: savedUser.email },
      { secret: process.env.JWT_SECRET || 'Kevin123' },
    );
    return {
      token,
      user: {
        id_usuario: savedUser.id,
        nombre: savedUser.nombre ?? savedUser.email,
        email: savedUser.email,
      },
    };
  }
}
