import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { Usuario } from '../entities/usuario.entity.js';
import { rolpersonal } from '../entities/rol-personal.entity.js';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'Kevin123',
    }),
    TypeOrmModule.forFeature([Usuario, rolpersonal]),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtService],
})
export class AuthModule {}
