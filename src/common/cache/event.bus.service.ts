import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import Redis from "ioredis";
import "dotenv/config"

@Injectable()
export class EventBus implements OnModuleDestroy, OnModuleInit {

    private readonly logger: Logger = new Logger(EventBus.name);

    private readonly pub: Redis;

    private readonly sub: Redis;

    constructor(){
        const config = {
            host: process.env.REDIS_HSOT ?? "127.0.0.1",
            port: process.env.REDIS_PORT ?? 6379
        }

        this.pub = new Redis(`redis://${config.host}:${config.port}`);
        this.sub = new Redis(`redis://${config.host}:${config.port}`);
    }

    public async subcribe(chanel: string, callback: (data: any) => void){
        await this.sub.subscribe(chanel);
        this.sub.on("message", (ch, message) => {
            if(ch == chanel){
                try{
                    callback(JSON.parse(message));
                }catch(error){
                    callback(message)
                }
            }
        })
    }

    public async publish(chanel: string, message: any): Promise<void> {
        const payload = typeof message == "string" ? message : JSON.stringify(message);
        this.pub.publish(chanel, payload);
        this.logger.log(`Successfully publish chanel ${chanel}`)
    }


    onModuleDestroy() {
        this.pub.quit();
        this.sub.quit();
    }

    onModuleInit() {
        this.logger.log("Event Bus alredy accept topic");
    }
}