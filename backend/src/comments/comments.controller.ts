import { Controller, UseGuards, Get, Patch, Param, Delete } from "@nestjs/common";
import { AuthGuard } from "src/auth/quards/auth.guards";
import { CommentService } from "./comments.service";
import { Comments } from "./comments.entites";



@UseGuards(AuthGuard)
@Controller()
export class CommentController{
    constructor(
        private commentService: CommentService
    ) {}

    @Get('/comments')
    async getAllCommetsUnderPost(postId: number): Promise<Comments[] | null> {
        return await this.commentService.getAllCommetnsUnderPost(postId)
    }
}