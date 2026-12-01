import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { CatalogModule } from './catalogo/catalogo.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'api-usuarios',
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: Number(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USER || 'postgres',
      password: process.env.DATABASE_PASSWORD || 'Kevin12345',
      database: process.env.DATABASE_NAME || 'login_clase',
      ssl: { rejectUnauthorized: false },
      autoLoadEntities: true,
      synchronize: true,
      logging: true,
      ssl:
        process.env.DATABASE_HOST && process.env.DATABASE_HOST !== 'localhost'
          ? { rejectUnauthorized: false }
          : false,
    }),

    AuthModule,
    CatalogModule,
    UsuariosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
