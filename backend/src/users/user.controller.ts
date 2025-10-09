import { ClassSerializerInterceptor, Controller, UseGuards, UseInterceptors, Get } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserEntity } from "src/validationMethod/searilization.mod";


@Controller()
export class UserController{

    constructor(
        private userService: UserService
    ) {}
    
    @Get('/users')
    @UseInterceptors(ClassSerializerInterceptor)
    async getAllUsers(): Promise<UserEntity[] | undefined> {
        const users = await this.userService.getAllUsers()

        return users?.map(user => new UserEntity(user))
    }
}