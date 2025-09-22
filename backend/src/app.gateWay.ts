import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody } from "@nestjs/websockets"
import { Server } from "socket.io"
import { PostService } from "./posts/post.service"
import { CommentService } from "./comments/comments.service"


@WebSocketGateway({namespace: 'postsUpadate'})
export class LikeGateWay {
    @WebSocketServer()
    server: Server

    constructor (
        private postService: PostService,
        private commentService: CommentService
    ) {}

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


    @SubscribeMessage('addComment')
    async handleNewComment(
        @MessageBody() payload: {userId: number, postId: number, message: string}
    ) {
        await this.commentService.newAddComment(payload.postId, payload.userId, payload.message)

        this.server.emit('addComment', {
            postId: payload.postId,
            userId: payload.userId,
            message: payload.message
        })
    }


    @SubscribeMessage('updateComment')
    async handleUpdateComment(
        @MessageBody() payload: {id: number, message: string}
    ) {
        await this.commentService.updateComment(payload.id, payload.message)

        this.server.emit('updateComment', {
            id: payload.id,
            message: payload.message
        })
    }

    @SubscribeMessage('updatePost')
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

    @SubscribeMessage('createNewPost')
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

    @SubscribeMessage('removeComment')
    async handleRemovingComment(
        @MessageBody() payload: {userId: number} 
    ) {
        await this.commentService.removeSomeComment(payload.userId)

        this.server.emit('removeComment', {
            userId: payload.userId
        })
    }
}