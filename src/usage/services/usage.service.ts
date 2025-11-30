import { Inject, Injectable, UseFilters } from '@nestjs/common';
import { UsageRepository } from '../repositories/usage.repository';
import { ErrorFilter } from 'src/common/error/error.filter';
import { ApplicationContext } from 'src/common/utils/context.util';
import { AUTHOR, USAGE_CACHE_KEYS } from 'src/common/cache/cache.constant';
import { ApiResponse } from 'src/common/utils/response.util';
import { CacheService } from 'src/common/cache/cache.service';

@Injectable() @UseFilters(ErrorFilter)
export class UsageService {

    @Inject(UsageRepository)
    private readonly usageRepository: UsageRepository;

    @Inject(ApplicationContext)
    private readonly appContext: ApplicationContext;

    @Inject(CacheService)
    private readonly cacheService: CacheService;

    public async getTopClient(){
        return this.usageRepository.getTopClient();
    }

    public async daily(){
        const aud = this.appContext.get<{sub: string, email: string}>(AUTHOR);
        const cache = await this.cacheService.get<string>(USAGE_CACHE_KEYS.daily(aud.sub));
        if(cache){
            return ApiResponse.success("Successfully get daily usage", JSON.parse(cache))
        }
        const result = await this.usageRepository.getDailyUsageFor7Days(aud.sub);
        const dailyData: DailyUsageItem[] = [];
        const resultMap = new Map(
            result
            .filter(row => row.date) // hapus data null
            .map(row => {
                const isoString = row.date instanceof Date 
                ? row.date.toISOString() 
                : String(row.date);
                const dateKey = isoString.split('T')[0];
                return [dateKey, parseInt(row.count, 10)];
            })
        );
       for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setUTCDate(d.getUTCDate() - i); // ← gunakan UTC
            const dateStr = d.toISOString().split('T')[0];
            
            dailyData.push({
                date: dateStr,
                count: resultMap.get(dateStr) || 0,
            });
        }
        await this.cacheService.set(USAGE_CACHE_KEYS.daily(aud.sub), JSON.stringify(dailyData));

        return ApiResponse.success("Successfully get daily usage", dailyData)
    }

    public async getTopUsage(){
        const cached = await this.cacheService.get<string>(USAGE_CACHE_KEYS.top);
        if(cached){
            return ApiResponse.success("Successfully get top usage", JSON.parse(cached));
        }
        const result = await this.getTopClient();
        await this.cacheService.set(USAGE_CACHE_KEYS.top, JSON.stringify(result), 3600_000);
        return ApiResponse.success("Sucessfully get top usage", result);
    }


}


type DailyUsageItem = {
    date: string;
    count: number;
}