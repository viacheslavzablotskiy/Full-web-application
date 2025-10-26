import { Controller, Get, Param, Req, Post, UseGuards, Body, UsePipes, Delete, UnauthorizedException, UseInterceptors, UploadedFile } from "@nestjs/common";
import { PostService } from "./post.service";
import { PostEntity } from "./posts.entities";
import { AuthGuard } from "src/auth/quards/auth.guards";
import type { Request } from "express";
import { GetAllPosts } from "./posts.scema";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { join } from "path";


@UseGuards(AuthGuard)
@Controller()
export class PostController {

     constructor (
        private postService: PostService
     ){}

    @Get('/posts')
    async allPosts(@Req() req: Request): Promise<GetAllPosts[] | null> {
        if (!req.user?.id) {
            throw new UnauthorizedException('You dont have some token')
        }
        
        return await this.postService.getAllPosts(req.user.id)
    }

    @Get('/posts/:postId')
    async getPostById(@Param('postId') postId: number) : Promise<PostEntity | null> {
        return await this.postService.getPostById(postId)
    }

    @Post('/image')
    @UseInterceptors(FileInterceptor('image', {
        storage: diskStorage({
            destination: join(process.cwd(), 'uploads'),
            filename: (req, file, cb) => {
                const uniqueName = Date.now() + '-' + file.originalname
                cb(null, uniqueName)
            }
        })
    }))
    async uploadImage(@UploadedFile() file: Express.Multer.File){
        return {path: `uploads/${file.filename}`}
    }

    @UseGuards(AuthGuard)
    @Post('/posts/deleteLikes')
    async deleteAllLikes(@Body() postId: number): Promise<string> {
        const response = await this.postService.deleteAllLikes(postId)

        return response
    }
}