import {Injectable} from '@nestjs/common'
import { User } from './entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'



@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>
    ) {}

    async getAllUsers(): Promise<User[] | null> {
        return this.usersRepository.find()
    }


    async getByLogin(login: string): Promise<User | null> {
        return this.usersRepository.findOneBy({login: login})
    } 

    async getByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOneBy({email: email})
    }

    async getByLoginAndEmail(login: string, email: string): Promise<User | null> {
        return this.usersRepository.findOneBy({
            login: login,
            email: email,
        })
    }

    async createNewUser(login: string, email: string, password: string): Promise<User> {
        const hash_password = await bcrypt.hash(password, 10);
        const user = this.usersRepository.create({
            login: login,
            email: email,
            password: hash_password,
        })

        return this.usersRepository.save(user)
    }
}