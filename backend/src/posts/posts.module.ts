import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "src/auth/auth.module";
import { PostEntity, PostLike } from "./posts.entities";
import { PostService } from "./post.service";
import { PostController } from "./posts.controller";

@Module({
    imports: [AuthModule, TypeOrmModule.forFeature([PostEntity, PostLike])],
    controllers: [PostController],
    providers: [PostService],
    exports: [PostService, TypeOrmModule] 
})
export class PostModule {

}