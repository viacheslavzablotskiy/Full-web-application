import { Controller, UseGuards, Get, Patch, Param, Delete } from "@nestjs/common";
import { AuthGuard } from "src/auth/quards/auth.guards";
import { CommentService } from "./comments.service";
import { Comments } from "./comments.entites";
import { getAllCom } from "./schema";




@Controller()
export class CommentController{
    constructor(
        private commentService: CommentService
    ) {}

    @Get('/comments')
    async getAllComments(): Promise<getAllCom[] | null> {
        console.log('hello');
        
        return await this.commentService.getAllComments()

    }

    @Get('/comments/post/:postId')
    async getAllCommetsUnderPost(@Param('PostId') postId: number): Promise<Comments[] | null> {
        return await this.commentService.getAllCommetnsUnderPost(postId)
    }
}