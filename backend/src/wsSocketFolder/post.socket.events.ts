import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody } from "@nestjs/websockets";
import type {Server} from 'socket.io'
import { PostService } from "src/posts/post.service";
import { UsePipes } from "@nestjs/common";
import { ZodValidationPipe } from "src/validationMethod/zod-validation.pipe";
import { createNewPostSchema, type NewPostType, updatePostSchema, type  PostNewType } from "./schema/postSchemas";


@WebSocketGateway({namespace: 'socialNetwork'})
export class LikeGateWayPosts{
    @WebSocketServer()
    server: Server

    constructor(
        private postService: PostService,
    ){
        console.log('example of the class');
        
    }

    @SubscribeMessage('addLikePost')
    async handleAddLike(
        @MessageBody() payload: {userId: number, postId: number}
        ) {
            console.log(payload.userId, payload.postId);
            
            
            await this.postService.createNewPostLike(payload.postId, payload.userId)
            
            this.server.emit('addLikePost', {
                postId: payload.postId,
                userId: payload.userId,
            })
    }

    @SubscribeMessage('updatePost')
    @UsePipes(new ZodValidationPipe(updatePostSchema))
    async handleUpdatePost(
        @MessageBody() payload: PostNewType
    ) {
        await this.postService.updateCurrentPost(payload.id, payload.title, payload.description, payload.image)


        this.server.emit('updatePost', {
            id: payload.id,
            title: payload.title,
            description: payload.description,
            image: payload.image
        })
    }

    @SubscribeMessage('createNewPost')
    async handlecreateNewPost(
        @MessageBody() payload: NewPostType
    ) {
        console.log('hello my world');
        
        const result = await this.postService.createNewPost(payload.title, payload.description, payload.image, payload.userId)

        console.log(result);
        

        this.server.emit('createNewPost', {...result, userId: result.user.id, user: undefined})
    }

    @SubscribeMessage('removePost')
    async handleDeletePost(
        @MessageBody() payload: {id: number}
    ) {
        await this.postService.deletePost(payload.id)

        this.server.emit('removePost', {
            userId: payload.id
        })
    }

    @SubscribeMessage('removeLike')
    async handleRemovingLike(
        @MessageBody() payload: {userId: number, postId: number} 
    ) {
        await this.postService.deletePostLike(payload.userId, payload.postId)

        this.server.emit('removeLike', {
            userId: payload.userId, postId: payload.postId
        })
    }

}