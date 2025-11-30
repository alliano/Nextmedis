import { RefreshTokenClient } from "src/auth/entities/refresh.token.client.entity";
import { Column, Entity, Index, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Index(["apiKey"], {unique: true})
@Index(["email"], {unique: true})
@Entity({name: "clients"})
export class Client {
    
    @PrimaryGeneratedColumn("uuid")
    public uuid: string;

    @Column()
    public name: string;

    @Column()
    public email: string;

    @Column({name: "api_key"})
    public apiKey: string;

    @Column({name: "created_at", default: () => "CURRENT_TIMESTAMP"})
    public createdAt: Date;

    @OneToMany(() => RefreshTokenClient, (refresh) => refresh.client)
    public refreshToken: RefreshTokenClient;
}
