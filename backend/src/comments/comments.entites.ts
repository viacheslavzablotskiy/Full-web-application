import { PostEntity } from "src/posts/posts.entities";
import { User } from "src/users/entities";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class Comments {
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => PostEntity, {onDelete: 'CASCADE'})
    post: PostEntity

    @ManyToOne(() => User, {onDelete: 'CASCADE'})
    user: User

    @Column()
    message: string

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createdAt: Date
}