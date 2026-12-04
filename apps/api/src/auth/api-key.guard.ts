// 1 Imports: Injectable, CanActivate, ExecutionContext, UnauthorizedException from @nestjs/common
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

// 2 @Injectable() class ApiKeyGuard that implements CanActivate
@Injectable()
export class ApiKeyGuard implements CanActivate {
  // 3 canActivate(context): get the request
  canActivate(context: ExecutionContext): boolean {
    // 4 Read the x-api-key header
    const request = context.switchToHttp().getRequest();

    const sentKey = request.headers['x-api-key'];
    const realKey = process.env.API_KEY;
    // 5 If it doesn't match process.env.API_KEY, throw UnauthorizedException
    if (!realKey) {
      throw new UnauthorizedException(`Unauthorized access`);
    }
    if (sentKey !== realKey) {
      throw new UnauthorizedException(`Unauthorized access`);
    }
    // 6 Otherwise return true
    return true;
  }
}
