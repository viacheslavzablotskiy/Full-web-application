import { WebSocketGateway, WebSocketServer
    , MessageBody, SubscribeMessage
 } from "@nestjs/websockets";
 import type {Server} from 'socket.io'
import { CommentService } from "src/comments/comments.service";
import { UsePipes } from "@nestjs/common";
import { ZodValidationPipe } from "src/validationMethod/zod-validation.pipe";
import { CommentsSchema, updateCommentSchema, type updateCommentsSchema, type thisCommentsSchema } from './schema/commentSchemas';



@WebSocketGateway({namespace: 'socialNetwork'})
export class LikeGateWayCommetns {
    @WebSocketServer()
    server: Server

    constructor(
        private commentService: CommentService
    ){
        console.log('helllloo');
        
    }

    @SubscribeMessage('addNewComment')
    @UsePipes(new ZodValidationPipe(CommentsSchema))
    async handleNewComment(
            @MessageBody() payload: thisCommentsSchema
        ) {
            const response = await this.commentService.newAddComment(payload.postId, payload.userId, payload.message)
    
            this.server.emit('addNewComment', {
                id: response.id,
                postId: payload.postId,
                userId: payload.userId,
                message: payload.message
            })
    }


    @SubscribeMessage('updateComment')
    @UsePipes(new ZodValidationPipe(updateCommentSchema))
    async handleUpdateComment(
        @MessageBody() payload: updateCommentsSchema
    ) {
        await this.commentService.updateComment(payload.id, payload.message)

        this.server.emit('updateComment', {
            id: payload.id,
            message: payload.message
        })
    }

    @SubscribeMessage('removeByIdComment')
    async handleRemovingComment(
        @MessageBody() payload: {commentId: number, postId: number} 
    ) {
        await this.commentService.removeSomeComment(payload.commentId, payload.postId)

        this.server.emit('removeByIdComment', {
            postId: payload.postId,
            commentId: payload.commentId
        })
    }

    @SubscribeMessage('removeCommentMany')
    async handleRemovingManyComents(
        @MessageBody() payload: {commenstIds: number[]}
    ) {
        console.log(payload);
        
        this.server.emit('removeCommentMany', payload)
    }

}