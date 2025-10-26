import { MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";
import { User } from "src/users/entities";
import { UserService } from "src/users/user.service";

@WebSocketGateway({namespace: 'socialNetwork'})
export class UserGateWay {
    @WebSocketServer()
    server: Server


    constructor(
        private userService: UserService
    ) {}


    @SubscribeMessage('editProfile')
    async handleEditProfile(
        @MessageBody() payload: {login: string, email: string, image: string, id: number}
    ) {
        await this.userService.editCurrentUser(payload.login, payload.email, payload.image, payload.id)

        this.server.emit('editProfile', {
            id: payload.id,
            login: payload.login,
            email: payload.email,
            image: payload.image
        })
    }

    @SubscribeMessage('changePhone')
    async handleChangePhone(
        @MessageBody() payload: {id: number, phone: string}
    ) {
        await this.userService.changeUserPhone(payload.id, payload.phone)

        this.server.emit('changePhone', {
            userId: payload.id,
            phone: payload.phone
                })
    }


    @SubscribeMessage('changeSomeDataUser')
    async handleChangeSomeData(
        @MessageBody() payload: {userId: number, data: Partial<Omit<User, 'id'>>}
    ) {

        await this.userService.changeSomeDataOrWholeUser(payload.userId, payload.data)

        this.server.emit('changeSomeDataUser', {
            userId: payload.userId, data: payload.data
        })
    }


}