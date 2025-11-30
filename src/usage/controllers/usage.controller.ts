import { Controller, Get, Header, HttpCode, HttpStatus, Inject, UseFilters, UseGuards } from '@nestjs/common';
import { UsageService } from '../services/usage.service';
import { JwtAccessGuard } from 'src/common/guard/jwt.access.guard';
import { ErrorFilter } from 'src/common/error/error.filter';
import { SkipThrottle } from '@nestjs/throttler';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';

@ApiTags('Usage')
@SkipThrottle()
@Controller('/api') @UseFilters(ErrorFilter)
export class UsageController {

    @Inject(UsageService)
    private readonly usageService: UsageService;

    @Get("/daily")
    @ApiOperation({ summary: 'Get daily usage for last 7 days' })
    @ApiSecurity('JWT-auth') // ← Tampilkan di Swagger UI
    @ApiResponse({ status: 200, description: 'Success' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @HttpCode(HttpStatus.OK)
    @Header("Content-Type", "application/json")
    @UseGuards(JwtAccessGuard)
    public async daily(){
        return this.usageService.daily();
    }

    @Get("/top")
    @ApiOperation({ summary: 'Get top 3 clients in last 24 hours' })
    @ApiSecurity('JWT-auth')
    @ApiResponse({ status: 200, description: 'Success' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @HttpCode(HttpStatus.OK)
    @Header("Content-Type", "application/json")
    @UseGuards(JwtAccessGuard)
    public async top(){
        return this.usageService.getTopUsage();
    }
}
