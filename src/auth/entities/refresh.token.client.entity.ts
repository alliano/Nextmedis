import { Client } from "src/clients/entities/client.entity";
import { Column, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Index(["tokenUuid"], {unique: true})
@Entity({name: "refresh_token_client"})
export class RefreshTokenClient {
    
    @PrimaryGeneratedColumn("uuid")
    public uuid: string;

    @ManyToOne(() => Client, (client) => client.refreshToken)
    public client: Client;

    @Column({name: "token_uuid", nullable: false})
    public tokenUuid: string;

    @Column({type: "text", nullable: false, name: "token_hash"})
    public tokenHash: string;

    @Column({type: "date", name: "expired_at"})
    public expiredAt: Date;

    @Column({default: false})
    public revoke: boolean;

    @Column({type: "timestamp", default: () => "CURRENT_TIMESTAMP"})
    public createdAt: Date;
}