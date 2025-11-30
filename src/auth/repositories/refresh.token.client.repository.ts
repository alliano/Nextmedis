import { Repository } from "typeorm";
import { RefreshTokenClient } from "../entities/refresh.token.client.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateClientRefreshToken } from "../dto/client.dto";
import { Injectable } from "@nestjs/common";

@Injectable()
export class RefreshTokenClientRepository {

    @InjectRepository(RefreshTokenClient)
    private readonly refrehTokenClient: Repository<RefreshTokenClient>;

    public async create(request: CreateClientRefreshToken){
        await this.refrehTokenClient.save({
            client: request.client,
            tokenHash: request.tokenHash,
            expiredAt: request.expiredAt,
            tokenUuid: request.tokenUuid
        });
    }
    
    public async findIncludeClient(tokenUuid: string){
        return await this.refrehTokenClient.findOne({
            where: {
                tokenUuid: tokenUuid
            },
            relations: ["client"]
        })
    }
}