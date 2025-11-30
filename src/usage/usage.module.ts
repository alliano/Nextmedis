import { Module } from '@nestjs/common';
import { UsageService } from './services/usage.service';
import { UsageController } from './controllers/usage.controller';
import { UsageListener } from './listeners/usage.listener';
import { UsageRepository } from './repositories/usage.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Log } from 'src/logs/entities/log.entity';

@Module({
  providers: [UsageService, UsageListener, UsageRepository],
  controllers: [UsageController],
  imports: [
    TypeOrmModule.forFeature([Log])
  ]
})
export class UsageModule {}
