import {Injectable, NotFoundException} from '@nestjs/common'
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

    async getUserById(userId: number): Promise<User | null> {


        const response = this.usersRepository.findOneBy({
            id: userId
        })

        if (!response) return null

        return response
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

    async editCurrentUser(login: string, email: string, image: string, id: number): Promise<User> {
        const currentUser = await this.getByLogin(login)
        if (!currentUser) {
            throw new NotFoundException('There is not any user with this login')
        }
        currentUser.login = login
        currentUser.image = image,
        currentUser.email = email

        return this.usersRepository.save(currentUser)
    }

    async changeUserPhone(userId: number, phone: string): Promise<void> {
        const currentUser = await this.getUserById(userId)

        if (!currentUser) return

        currentUser.phone = phone

        this.usersRepository.save(currentUser)

        return 
    }


    async changeSomeDataOrWholeUser(userId: number, data: Partial<Omit<User, 'id'>>): Promise<void> {
        const currentUser = await this.getUserById(userId)

        if (!currentUser) {
            console.log('there is not any users with this Id');
            return    
        }

        this.usersRepository.update({id: userId}, data)
        
    }
}