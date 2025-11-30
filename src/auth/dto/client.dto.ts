import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { Client } from "src/clients/entities/client.entity";

export class LoginCientRequestDTO {

    @ApiProperty({example: "4932487242487324032002hfn0384nd", description: "api_key that use to register"})
    @IsNotEmpty({message: "api_key is required"})
    public api_key: string;
}

export class CreateClientRefreshToken {
    public client: Client;
    public tokenHash: string;
    public expiredAt: Date;
    public tokenUuid: string;
}

export class ClientRefreshTokenDTO {
    
    @ApiProperty({example: "019acf17-a97b-76e8-83bc-7ca1546df5c5.adbb7bf5025a8001f306c0951c533df3f67784fc7c53f4ecf47d4367dd55f9d4",  description: "refresh token that acchive after generate jwt token"})
    @IsNotEmpty({message: "refresh_token is required"})
    public refresh_token: string;
}