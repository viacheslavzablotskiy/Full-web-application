import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "src/auth/auth.module";
import { PostEntity, PostLike } from "./posts.entities";
import { PostService } from "./post.service";
import { PostController } from "./posts.controller";
import { LikeGateWayPosts } from "./posts.gateway";

@Module({
    imports: [AuthModule, TypeOrmModule.forFeature([PostEntity, PostLike])],
    controllers: [PostController],
    providers: [PostService, LikeGateWayPosts],
    exports: [] 
})
export class PostModule {

}