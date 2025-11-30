import { Injectable } from "@nestjs/common";
import { ILike, Repository } from "typeorm";
import { Client } from "../entities/client.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { RegisterClientRequest } from "../dto/client.dto";

@Injectable()
export class ClientRepository {

    @InjectRepository(Client)
    private readonly cient: Repository<Client>;


    public async register(request: RegisterClientRequest){
        return await this.cient.save({
            apiKey: request.api_key,
            name: request.name,
            email: request.email
        })
    }

    public async findByEmail(email: string){
        return await this.cient.findOne({
            where: {
                email: email
            }
        })
    }

    public async findByApiKey(apiKey: string){
        return await this.cient.findOne({
            where: {
                apiKey: apiKey
            }
        })
    }

    public async findAll(page: number, pageSize: number, email?: string){
        const where = email ? { email: ILike(`${email}`) } : {};
        const [data, total] = await this.cient.findAndCount({
            skip: (page - 1) * pageSize,
            take: pageSize,
            where,
            order: {
                uuid: "DESC"
            }
        });
        return {
            data: data,
            total: total
        }
    }
}
