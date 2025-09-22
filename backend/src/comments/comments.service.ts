import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Comments } from "./comments.entites";
import { Repository } from "typeorm";
import { number } from "zod";
import { PostService } from "src/posts/post.service";
import { PostEntity } from "src/posts/posts.entities";




@Injectable()
export class CommentService{
    constructor(
        @InjectRepository(Comments)
        private repository: Repository<Comments>,

        @InjectRepository(PostEntity)
        private repositoryPost: Repository<PostEntity>,

        private postService: PostService
    ) {}
    
    async getAllCommetnsUnderPost(postId: number): Promise<Comments[] | null> {
        return this.repository.find({
            where: ({
                post: {id: postId}
            })
        })
    }

    async getCommentById(id: number): Promise<Comments | null> {
        return this.repository.findOneBy({
            id: id
        })
    }

    async updateComment(id: number, message: string): Promise<Comments> {
        const current_comment = await this.getCommentById(id)
        if (!current_comment) {
            throw new NotFoundException('there is no any comment with this id')
        }
        current_comment.message = message

        return this.repository.save(current_comment)
    }

    async newAddComment(postId: number, userId: number, message: string): Promise<Comments> {
        const currentPost = await this.postService.getPostById(postId)

        if (!currentPost) {
            throw new NotFoundException('there is not any post with this post(comment)')
        }

        currentPost.commnetsCount = currentPost.commnetsCount + 1

        await this.repositoryPost.save(currentPost)

        const newComment = this.repository.create({
            post: {id: postId},
            user: {id: userId},
            message: message
        })

        return this.repository.save(newComment)
    }


    async removeSomeComment(userId: number) {
        const currentPost = await this.postService.getPostByUserId(userId)

        if (!currentPost) {
            throw new NotFoundException('there is not any post with that id(remove comment)')
        }

        currentPost.commnetsCount = currentPost.commnetsCount - 1;

        await this.repositoryPost.save(currentPost)

        this.repository.delete({
            user: {id: userId}
        })
    }
        
}