import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody } from "@nestjs/websockets";
import type {Server} from 'socket.io'
import { PostService } from "./post.service";


@WebSocketGateway({namespace: 'postsUpadate'})
export class LikeGateWayPosts{
    @WebSocketServer()
    server: Server

    constructor(


        private postService: PostService
    ){}


    @SubscribeMessage('addLike')
        async handleAddLike(
            @MessageBody() payload: {userId: number, postId: number}
        ) {
            await this.postService.createNewPostLike(payload.postId, payload.userId)
    
            this.server.emit('addLike', {
                postId: payload.postId,
                userId: payload.userId,
                isLiked: true
            })
    }

    @SubscribeMessage('updatePost') /// this need zod schema
    async handleUpdatePost(
        @MessageBody() payload: {id: number, title: string, desciription: string, image: string}
    ) {
        await this.postService.updateCurrentPost(payload.id, payload.title, payload.desciription, payload.image)


        this.server.emit('updatePost', {
            postId: payload.id,
            title: payload.title,
            description: payload.desciription,
            image: payload.image
        })
    }

    @SubscribeMessage('createNewPost') ///this need zod schema
    async handlecreateNewPost(
        @MessageBody() payload: {title: string, description: string, image: string} 
    ) {
        const result = await this.postService.createNewPost(payload.title, payload.description, payload.image)

        this.server.emit('updatePost', result)
    }

    @SubscribeMessage('deletePost')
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
        @MessageBody() payload: {userId: number} 
    ) {
        await this.postService.deletePostLike(payload.userId)

        this.server.emit('removeLike', {
            userId: payload.userId,
            isLiked: false
        })
    }

}