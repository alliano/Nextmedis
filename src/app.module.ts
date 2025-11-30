import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { LogsModule } from './logs/logs.module';
import { ClientsModule } from './clients/clients.module';
import { UsageModule } from './usage/usage.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    CommonModule, 
    AuthModule, LogsModule, 
    ClientsModule, UsageModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 3600,
          limit: 1000,
          getTracker: (req) => {
            if(req.headers["x-api-key"])return req.headers["x-api-key"];
            return req.ip;
          }
        }
      ]
    })
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
