import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import "dotenv/config";
import { RefreshTokenClient } from 'src/auth/entities/refresh.token.client.entity';
import { Client } from 'src/clients/entities/client.entity';
import { Log } from 'src/logs/entities/log.entity';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: "postgres",
            // synchronize: true,
            // dropSchema: true,
            logging: true,
            replication: {
                master: {
                    host: process.env.DB_HOST,
                    port: Number(process.env.DB_PORT),
                    username: process.env.DB_USERNAME,
                    password: process.env.DB_PASSWORD,
                    database: process.env.DB_DATABASE
                },
                slaves: [
                    {
                        host: process.env.DB_HOST,
                        port: Number(process.env.DB_PORT),
                        username: process.env.DB_USERNAME,
                        password: process.env.DB_PASSWORD,
                        database: process.env.DB_DATABASE
                    }
                ]
            },
            entities: [
                Log, Client, RefreshTokenClient
            ]
        }),
        
    ],
})
export class DatabaseModule {}
