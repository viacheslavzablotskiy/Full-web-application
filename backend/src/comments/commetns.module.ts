import { Module } from "@nestjs/common";
import { CommentService } from "./comments.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Comments } from "./comments.entites";
import { LikeGateWayPosts } from "src/posts/posts.gateway";


@Module({
    imports: [TypeOrmModule.forFeature([Comments])],
    providers: [CommentService, LikeGateWayPosts],
    controllers: [],
    exports: [CommentService]
})
export class CommentModule {

}