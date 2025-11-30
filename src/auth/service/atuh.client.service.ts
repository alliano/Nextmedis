import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientRefreshTokenDTO, LoginCientRequestDTO } from '../dto/client.dto';
import {  RenewTokenReqeust } from '../dto/auth.dto';
import { JwtService } from '@nestjs/jwt';
import { ClientService } from 'src/clients/service/client.service';
import "dotenv/config";
import { uuidv7 } from 'uuidv7';
import { randomBytes } from 'crypto';
import * as bcrypt from "bcryptjs";
import { RefreshTokenClientRepository } from '../repositories/refresh.token.client.repository';
import { ApiResponse } from 'src/common/utils/response.util';

@Injectable()
export class AuthClientService {
    
    @Inject(JwtService)
    private readonly jwtService: JwtService;

    @Inject(ClientService)
    private readonly clientService: ClientService;

    @Inject(RefreshTokenClientRepository)
    private readonly refreshTokenRepo: RefreshTokenClientRepository;

    public async login(request: LoginCientRequestDTO){
        // cek by api_key
        const exist = await this.clientService.findByApiKey(request.api_key);
        if(!exist){
            throw new UnauthorizedException("api_key not registerd")
        }
        // generate access dan refresh token
        const payload = {
            sub: exist.uuid,
            email: exist.email
        }

        const refreshId: string = uuidv7();
        const refreshToken = randomBytes(32).toString("hex");

        const [encriptRefresh, accessToken] = await Promise.all([
            bcrypt.hash(refreshToken, 10),
            this.jwtService.signAsync(payload, {
                algorithm: "HS256",
                secret: process.env.JWT_SECRET,
                expiresIn: parseInt(process.env.JWT_ACCESS_TIME),
            })
        ]);

        await this.refreshTokenRepo.create({
            client: exist,
            expiredAt: new Date(Date.now() + 7 * 24 * 3600 * 1000), // refresh token will expire in 7 days
            tokenHash: encriptRefresh,
            tokenUuid: refreshId
        });

        return ApiResponse.success("Successfully geneate token", {accessToken, refreshToken: `${refreshId}.${refreshToken}`,  type: "Bearer", "expireIn": process.env.JWT_ACCESS_TIME})
        
    }

    public async refreshToken(request: ClientRefreshTokenDTO) {
        // cek token id pada tabel refresh token
        const [tokenId, tokenValue] = request.refresh_token.split(".");
        // generate access token baru
        if(!tokenId || !tokenValue){
            throw new UnauthorizedException("Invlaid refreh token");
        }
        const isRefreshTokenExist = await this.refreshTokenRepo.findIncludeClient(tokenId);
        if(!isRefreshTokenExist){
            throw new UnauthorizedException("Invalid refresh token")
        }
        const isValidToken = await bcrypt.compare(tokenValue, isRefreshTokenExist.tokenHash);
        if(!isValidToken){
            throw new UnauthorizedException("Invalid refresh token")
        }

        const payload = {
            sub: isRefreshTokenExist.client.uuid,
            email: isRefreshTokenExist.client.email
        }
        const accessToken = await this.jwtService.signAsync(payload, {
            algorithm: "HS256",
            secret: process.env.JWT_SECRET,
            expiresIn: parseInt(process.env.JWT_ACCESS_TIME),
        });

        return ApiResponse.success("Successfully refresh token", {accessToken, type: "Bearer", "expireIn": process.env.JWT_ACCESS_TIME});
    }
}
