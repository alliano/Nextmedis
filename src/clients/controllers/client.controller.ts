import { Body, Controller, Header, HttpCode, HttpStatus, Inject, Post, UseFilters } from '@nestjs/common';
import { ClientService } from '../service/client.service';
import { RegisterClientRequest } from '../dto/client.dto';
import { ErrorFilter } from 'src/common/error/error.filter';
import { SkipThrottle } from '@nestjs/throttler';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags("Clients")
@SkipThrottle()
@Controller('/api') @UseFilters(ErrorFilter)
export class ClientController {

    @Inject(ClientService)
    private readonly clientService: ClientService;

    @Post("/register")
    @ApiOperation({ summary: 'Register a new client' })
    @ApiResponse({ status: 201, description: 'Client registered successfully' })
    @ApiResponse({ status: 400, description: 'Invalid input' })
    @HttpCode(HttpStatus.CREATED)
    @Header("Content-Type", "application/json")
    public async register(@Body() request: RegisterClientRequest){
        return await this.clientService.register(request);
    }

    
}
