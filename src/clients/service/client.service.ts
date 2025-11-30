import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { ClientRepository } from '../repositories/client.repository';
import { RegisterClientRequest } from '../dto/client.dto';
import { ApiResponse } from 'src/common/utils/response.util';
import { Client } from '../entities/client.entity';
import { CacheService } from 'src/common/cache/cache.service';
import { generatePagingKeyRedis } from 'src/common/cache/cache.constant';

@Injectable()
export class ClientService {

    @Inject(ClientRepository)
    private readonly clientRepository: ClientRepository;

    @Inject(CacheService)
    private readonly cacheService: CacheService;

    public async register(reqeust: RegisterClientRequest){
        const [isEmailExist, isApiKeyExist] = await Promise.all([
            this.clientRepository.findByEmail(reqeust.email),
            this.clientRepository.findByApiKey(reqeust.api_key)
        ]);
        if(isEmailExist){
            throw new ConflictException(`email ${reqeust.email} alredy use`);
        }
        
        if(isApiKeyExist){
            throw new ConflictException(`api_key ${reqeust.api_key} alredy use`);
        }

        const result = await this.clientRepository.register(reqeust);
        return ApiResponse.success<Client>("Successfully create client", result);
    }

    // I assumted in this api will often hit so i decide to catch this api
    public async findAll(page: number, pageSize: number, email?: string){
        const cache = await this.cacheService.get(generatePagingKeyRedis(page, pageSize)) as {data: Array<Client>, total: number};
        if(!cache){
            const {data, total} = await this.clientRepository.findAll(pageSize, page, email);
            await this.cacheService.set(generatePagingKeyRedis(page, pageSize), {data, total}, 20000);
            return ApiResponse.success<Array<Client>>("Successfully get all clients", data, {
                order_by: "DESC",
                page: page,
                page_size: pageSize,
                total_data: total,
                total_page: Math.ceil(page / pageSize)
            })
        }else{
            return ApiResponse.success<Array<Client>>("Successfully get all cleints", cache.data, {
                order_by: "DESC",
                page: page,
                page_size: (page - 1) * pageSize,
                total_data: cache.total,
                total_page: Math.ceil(page / pageSize)
            });
        }
    }

    public async findByApiKey(apiKey: string){
        return await this.clientRepository.findByApiKey(apiKey);
    }
}
