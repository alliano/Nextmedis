import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Log } from "src/logs/entities/log.entity";
import { Repository } from "typeorm";

@Injectable()
export class UsageRepository {

    @InjectRepository(Log)
    private readonly log: Repository<Log>;

    public async getTopClient() {
        return this.log
                .createQueryBuilder('log')
                .select('log.clientId', 'clientId')
                .addSelect('COUNT(*)', 'total')
                .where('log.timestamp >= NOW() - INTERVAL \'1 day\'')
                .groupBy('log.clientId')
                .orderBy('total', 'DESC')
                .limit(3)
                .getRawMany();
    }

    public async getDailyUsageFor7Days(clientId: string){
        return await this.log.createQueryBuilder("log")
            .select("TO_CHAR(log.timestamp, 'YYYY-MM-DD')", "date")
            .addSelect("COUNT(*)", "count")
            .where("log.clientId = :clientId", {clientId})
            .andWhere("log.timestamp >= NOW() - INTERVAL '7 days'") 
            .groupBy("TO_CHAR(log.timestamp, 'YYYY-MM-DD')")
            .orderBy("date", "DESC")
            .getRawMany();

    }
}