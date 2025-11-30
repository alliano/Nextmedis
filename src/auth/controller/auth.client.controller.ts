import { Body, Controller, Header, HttpCode, HttpStatus, Inject, Post, UseFilters } from "@nestjs/common";
import { ClientRefreshTokenDTO, LoginCientRequestDTO } from "../dto/client.dto";
import { AuthClientService } from "../service/atuh.client.service";
import { ErrorFilter } from "src/common/error/error.filter";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { SkipThrottle } from "@nestjs/throttler";

@ApiTags('Auth')
@Controller("/api/auth") @UseFilters(ErrorFilter)
export class AuthClientController {

    @Inject(AuthClientService)
    private readonly authClientService: AuthClientService;

    @Post("/token") @SkipThrottle({default: false})
    @ApiOperation({ summary: 'Exchange API key for JWT token' })
    @ApiResponse({ status: 201, description: 'JWT token generated successfully' })
    @ApiResponse({ status: 401, description: 'Invalid API key' })
    @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
    @HttpCode(HttpStatus.OK)
    @Header("Content-Type", "application/json")
    public async login(@Body() request: LoginCientRequestDTO){
        return await this.authClientService.login(request);
    }
    
    @Post("/refresh") @SkipThrottle({default: false})
    @ApiOperation({ summary: 'Refresh token API key for JWT token' })
    @ApiResponse({ status: 201, description: 'Refresh token successfully generated' })
    @ApiResponse({ status: 401, description: 'Invalid refresh token' })
    @ApiResponse({ status: 429, description: 'Rate limit exceeded' })
    @HttpCode(HttpStatus.OK)
    @Header("Content-Type", "application/json")
    public async refreshToken(@Body() request: ClientRefreshTokenDTO){
        return await this.authClientService.refreshToken(request);
    }
}