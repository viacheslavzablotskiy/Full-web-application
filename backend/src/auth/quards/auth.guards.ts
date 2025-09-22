import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Request } from "express";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";



@Injectable()
export class AuthGuard implements CanActivate {

    constructor(
        private jwtService: JwtService,
        private configService: ConfigService
    ) {}
    
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const current_request = context.switchToHttp().getRequest<Request>()
        const token = this.extractTokenFromRequest(current_request)
        console.log(token)

        if (!token) {
            throw new UnauthorizedException('Access token is missing')
        }

        try {
            const payload = await this.jwtService.verifyAsync(token, {
                secret: this.configService.get<string>('SECRET')
            })
            current_request['user'] = payload 
        } catch(err) {
            throw new UnauthorizedException('Invalid or expired token')
        } 


        return true
    }

    private extractTokenFromRequest(request: Request): string | undefined {
        return request.cookies?.access_token
    }
}