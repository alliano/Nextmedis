import { Global, Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './cache/redis.module';
import { CacheService } from './cache/cache.service';
import { EventBus } from './cache/event.bus.service';
import { ApplicationContext } from './utils/context.util';


@Global()
@Module({
  imports: [DatabaseModule, RedisModule],
  providers: [CacheService, EventBus, ApplicationContext],
  exports: [CacheService, EventBus, ApplicationContext]
})
export class CommonModule {}
