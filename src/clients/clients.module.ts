import { Module } from '@nestjs/common';
import { ClientController } from './controllers/client.controller';
import { ClientService } from './service/client.service';
import { ClientRepository } from './repositories/client.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';

@Module({
  providers: [ClientService, ClientRepository],
  controllers: [ClientController],
  imports: [
    TypeOrmModule.forFeature([Client])
  ],
  exports: [
    ClientService
  ]
})
export class ClientsModule {}
