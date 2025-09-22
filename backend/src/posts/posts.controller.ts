import { Controller, Get, Param, Req, Post, UseGuards, Body, UsePipes, Delete, UnauthorizedException } from "@nestjs/common";
import { PostService } from "./post.service";
import { PostEntity } from "./posts.entities";
import { AuthGuard } from "src/auth/quards/auth.guards";
import { createNewPostSchema, type PostNewType} from "./posts.scema";
import { ZodValidationPipe } from "src/auth/auth.pipe";
import type { Request } from "express";


@UseGuards(AuthGuard)
@Controller()
export class PostController {

     constructor (
        private postService: PostService
     ){}

    @Get('/posts')
    async allPosts(@Req() req: Request): Promise<PostEntity[] | null> {
        if (!req.user?.id) {
            throw new UnauthorizedException('You dont have some token')
        }
        return await this.postService.getAllPosts(req.user.id)
    }

    @Get('/posts/:postId')
    async getPostById(@Param('postId') postId: number) : Promise<PostEntity | null> {
        return await this.postService.getPostById(postId)
    }
}