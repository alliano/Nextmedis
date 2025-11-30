import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtAccessSgrateghy } from './strategy/jwt.acccess.strateghy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule } from 'src/clients/clients.module';
import { AuthClientService } from './service/atuh.client.service';
import { Client } from 'src/clients/entities/client.entity';
import { RefreshTokenClientRepository } from './repositories/refresh.token.client.repository';
import { RefreshTokenClient } from './entities/refresh.token.client.entity';
import { AuthClientController } from './controller/auth.client.controller';

@Module({
  providers: [
    JwtAccessSgrateghy,
    AuthClientService, RefreshTokenClientRepository
  ],
  controllers: [AuthClientController],
  imports: [
    PassportModule,
    JwtModule.register({
      global: true
    }),
    TypeOrmModule.forFeature([Client, RefreshTokenClient]),
    ClientsModule
  ],
  exports: []
})
export class AuthModule {}
