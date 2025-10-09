import { Module } from "@nestjs/common";
import { CommentService } from "./comments.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Comments } from "./comments.entites";
import { AuthModule } from "src/auth/auth.module";
import { PostModule } from "src/posts/posts.module";
import { CommentController } from "./comments.controller";


@Module({
    imports: [TypeOrmModule.forFeature([Comments]), AuthModule, PostModule],
    providers: [CommentService],
    controllers: [CommentController],
    exports: [CommentService]
})
export class CommentModule {

}