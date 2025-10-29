import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";



@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({unique: true})
    login: string

    @Column({unique: true})
    email: string

    @Column()
    password: string

    @Column({default: 'forNotAuthPeople.webp'})
    image: string

    @Column({nullable: true})
    phone: string

    @Column({nullable: true})
    age: number

    @Column({nullable: true})
    hobby: string

    @Column({nullable: true})
    about: string
}