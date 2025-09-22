import { WebSocketGateway, WebSocketServer
    , MessageBody, SubscribeMessage
 } from "@nestjs/websockets";
 import type {Server} from 'socket.io'
import { CommentService } from "./comments.service";


@WebSocketGateway({namespace: 'postsUpadate'})
export class LikeGateWayCommetns {
    @WebSocketServer()
    server: Server

    constructor(
        private commentService: CommentService
    ){}

    @SubscribeMessage('addComment') //// this need zod schema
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


    @SubscribeMessage('updateComment') /// this need zod schema
    async handleUpdateComment(
        @MessageBody() payload: {id: number, message: string}
    ) {
        await this.commentService.updateComment(payload.id, payload.message)

        this.server.emit('updateComment', {
            id: payload.id,
            message: payload.message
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