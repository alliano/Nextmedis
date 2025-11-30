import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import "dotenv/config";
import { ApplicationContext } from '../utils/context.util';
import { AUTHOR } from '../cache/cache.constant';

@Injectable()
export class JwtAccessGuard extends AuthGuard('jwt-access') {

  @Inject(ApplicationContext)
  private readonly appContext: ApplicationContext;

  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      if (info?.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token expired, please login first');
      }

      if (info?.message === 'No auth token') {
        throw new UnauthorizedException(
          'Token not provided, please login first',
        );
      }

      throw new UnauthorizedException('Invalid token, please login first');
    }
    this.appContext.set(AUTHOR, user);
    return user;
  }

}
