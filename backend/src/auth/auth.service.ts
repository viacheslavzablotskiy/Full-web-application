
import {Injectable, UnauthorizedException, ConflictException} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt'
import { UserService } from 'src/users/user.service';


@Injectable()
export class AuthService {
    constructor (
        private userService: UserService,
        private jwtService: JwtService
    ) {}

    async signIn(login: string, email: string, password: string) {
        const user = await this.userService.getByLoginAndEmail(login, email);
        
        if (!user) {
            throw new UnauthorizedException('User not found')
        }

        const isPaswordValid = await bcrypt.compare(password, user.password)
        if (!isPaswordValid) {
            throw new UnauthorizedException('Invalid credential')
        }

        const payload  = {sub: user.id, username: user.login}

        const token = {access_token: await this.jwtService.signAsync(payload)}

        return {token, user: {login: user.login, id: user.id}}
    }

    async signUp(login: string, email: string, password: string) {
        const [userByLogin, userByEmail] = await Promise.all([this.userService.getByLogin(login),
            this.userService.getByEmail(email)
        ])
        
        if (userByEmail) {
            throw new ConflictException('There is some user with this email')
        }

        if (userByLogin) {
            throw new ConflictException('There is some user with this login')
        }

        return await this.userService.createNewUser(login, email, password)
    }
}
