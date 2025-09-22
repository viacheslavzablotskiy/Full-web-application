import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { UserModule } from "src/users/users.module";
import { AuthGuard } from "./quards/auth.guards";
import { ZodValidationPipe } from "./auth.pipe";

@Module({
    imports: [UserModule],
    controllers: [AuthController, AuthGuard, ZodValidationPipe],
    providers: [AuthService],
    exports: [AuthGuard, ZodValidationPipe]
})
export class AuthModule {

}