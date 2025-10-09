import { User } from "src/users/entities";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class PostEntity {
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => User, {onDelete: 'CASCADE'})
    @JoinColumn({name: 'userId'})
    user: User

    @Column()
    title: string

    @Column()
    description: string

    @Column()
    image: string

    @Column({default: 0})
    likeCount: number

    @Column({default: 0})
    commnetsCount: number

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date
}


@Entity()
export class PostLike {
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => PostEntity, {onDelete: 'CASCADE'})
    post: PostEntity

    @ManyToOne(() => User, {onDelete: 'CASCADE'})
    user: User

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date
}