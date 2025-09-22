import { Controller, Post, Body, Res, UseInterceptors, ClassSerializerInterceptor, UsePipes, UseGuards} from "@nestjs/common";
import { AuthService } from "./auth.service";
import type { Response } from "express";
import { type CreateNewUser, type ValidationExistsUser, UserReturnVaueAfterValidation, createSchemaUser } from "./schema";
import { ZodValidationPipe } from "./auth.pipe";
import { AuthGuard } from "./quards/auth.guards";


@UseInterceptors(ClassSerializerInterceptor)
@Controller('auth')
export class AuthController {
    constructor (
        private authService: AuthService
    ) {}

    @UsePipes(new ZodValidationPipe(createSchemaUser))
    @Post('/login')
    async getToken(@Body() dto: ValidationExistsUser,
    @Res({passthrough: true}) res: Response): Promise<UserReturnVaueAfterValidation> {
        const {token, user} = await this.authService.signIn(dto.login, dto.email, dto.password)

        res.cookie('access_token', token.access_token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            path: '/',
            maxAge: 100 * 60 * 60
        })
        
        return user
    }

    @UsePipes(new ZodValidationPipe(createSchemaUser))
    @Post('/signup')
    async newUserRegister(@Body() dto: CreateNewUser) : Promise<void> {
        await this.authService.signUp(dto.login, dto.email, dto.password)
}
    @UseGuards(AuthGuard)
    @Post('/logout')
    async logout(@Res({passthrough: true}) res: Response): Promise<void> {
         res.clearCookie('access_token', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            path: '/'
         })
    }
}


