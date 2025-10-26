import { ClassSerializerInterceptor, Controller, UseGuards, UseInterceptors, Get, Post, UploadedFile } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserEntity } from "src/validationMethod/searilization.mod";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { join } from "path";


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

    @Post('/loadImageUser')
    @UseInterceptors(FileInterceptor('image', {
        storage: diskStorage({
            destination: join(process.cwd(), 'profileImage'),
            filename: (reg, file, cb) => {
                const uniqueName = Date.now() + '-' + file.originalname
                cb(null, uniqueName)
            }
        })
    }))
    async loadUserImage(@UploadedFile() file: Express.Multer.File) {
        return {path: `/profileImage/${file.filename}`}
    }
}