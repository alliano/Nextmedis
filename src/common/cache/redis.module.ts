import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-ioredis-yet';
import { CacheService } from './cache.service';
import "dotenv/config";

@Module({
    imports: [
        CacheModule.registerAsync({
            isGlobal: true,
            useFactory: async() => ({
                store: await redisStore({
                    host: process.env.REDIS_HOST ??'127.0.0.1',
                    port: 6379,
                    db: 0
                }), 
            }),
        })
    ],
    providers: [CacheService]
})
export class RedisModule {}