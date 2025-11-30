import { Inject, Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { CacheService } from "src/common/cache/cache.service";
import { EventBus } from "src/common/cache/event.bus.service";
import { UsageService } from "../services/usage.service";
import { USAGE_CACHE_KEYS } from "src/common/cache/cache.constant";

@Injectable()
export class UsageListener implements OnModuleInit {
    
    private readonly logger = new Logger(UsageListener.name);
    
    private preFetchScgedule: boolean = false;

    @Inject(EventBus)
    private readonly eventBus: EventBus;

    @Inject(CacheService)
    private readonly cacheService: CacheService;

    @Inject(UsageService)
    private readonly usageService: UsageService;


    private async handleLogCreated(payload: {clientId: string}){
        try{
            await Promise.all([
                this.cacheService.del(USAGE_CACHE_KEYS.daily(payload.clientId)),
                this.cacheService.del(USAGE_CACHE_KEYS.top)
            ]);
            this.logger.log(`Cache invalidated for client ${payload.clientId} and top usage`);
            this.preFetchTopUsage();
        }catch(error){
            this.logger.error('Failed to invalidate cache', error.stack);
        }
    }

    private async preFetchTopUsage(){
        /**
         * this is example implement debounce to limit qeury db request per 1 second
         */
        if(this.preFetchScgedule === true){
            return;
        }
        this.preFetchScgedule = true;
        setTimeout(() => this.preFetchScgedule = false, 1000);
        try{
            const topClient = await this.usageService.getTopClient();
            await this.cacheService.set(USAGE_CACHE_KEYS.top, topClient, 3600_000);
            this.logger.log("[Prefetch] Top usage cache refreshed")
        }catch(error){
            this.logger.warn('Prefetch top usage failed', error.stack);
        }
    }
    
    onModuleInit() {
        this.eventBus.subcribe("log:create", this.handleLogCreated.bind(this));
    }
}