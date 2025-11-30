import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { LRUCache } from 'lru-cache';

@Injectable()
export class CacheService {

    @Inject(CACHE_MANAGER)
    private readonly cache: Cache;

    private readonly lru = new LRUCache({max: 1000, ttl: 1000 * 60 * 60});

    private readonly logger: Logger = new Logger(CacheService.name);
    

    public async set(key: string, value: any, ttl = 3000): Promise<void> {
        try{
            await this.cache.set(key, value, ttl);
        }catch(e){
            this.logger.warn("Redis server is trouble")
        }
        this.lru.set(key, value, {ttl: ttl});
    }

    public async get<T>(key: string): Promise<T | null> {
        try {
            const value = await this.cache.get<T>(key);
            if (value !== undefined && value !== null) {
                return value;
            }
        } catch (error) {
            this.logger.warn(`Redis GET failed for key "${key}": ${error?.message ?? error}`);
        }

        const lruValue = this.lru.get(key) as T | undefined;
        if (lruValue !== undefined) {
            this.logger.debug(`LRU cache HIT for key "${key}"`);
            return lruValue;
        }

        return null;
    };

    public async del(key: string): Promise<void> {
        try{
            await this.cache.del(key);
        }catch(e){
            this.logger.warn("faild delete")
        }

        this.lru.delete(key);
    }
}
