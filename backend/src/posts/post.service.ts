import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { PostEntity, PostLike } from "./posts.entities";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";



@Injectable() 
export class PostService {

    constructor(
        @InjectRepository(PostEntity)
        private repositoryPost: Repository<PostEntity>,

        @InjectRepository(PostLike)
        private repositoryPostLike: Repository<PostLike>
    ) {}


    async getAllPosts(userId: number): Promise<(PostEntity & {isLiked: boolean})[] | null> {
        const allPosts = await this.repositoryPost.find()

        const currentLikeOfCurrentUser = await this.repositoryPostLike.find({
            where : {
                user: {id: userId}
            },
            relations: ['post']
        })
        const likePost = new Set(currentLikeOfCurrentUser.map(current_post => current_post.post.id))

        return allPosts.map(post => {
            return {...post, isLiked: likePost.has(post.id)}
        })
    }

    async getPostById(id: number): Promise<PostEntity | null> {
        return this.repositoryPost.findOneBy({
            id: id
        })
    }

    async getPostByUserId(userId: number): Promise<PostEntity | null> {
        return this.repositoryPost.findOneBy({
            user: {id: userId}
        })
    }

    async createNewPostLike(postId: number, userId: number): Promise<PostLike> {
        const newPostLike = this.repositoryPostLike.create({
            post: {id: postId},
            user: {id: userId},
        })

        const currentPost = await this.getPostById(postId)

        if (!currentPost) {
            throw new NotFoundException('There is no post with this id')
        }

        currentPost.likeCount = currentPost.likeCount + 1;

        await this.repositoryPost.save(currentPost)

        return  this.repositoryPostLike.save(newPostLike)
    }

    async deletePostLike(userId: number): Promise<void> {
        const currentPost = await this.getPostByUserId(userId)
        if (!currentPost) {
            throw new NotFoundException('there is no any post with that userId')
        }

        currentPost.likeCount = currentPost.likeCount - 1;

        await this.repositoryPost.save(currentPost)


        this.repositoryPostLike.delete({
            user: {id: userId}
        } )
    } 

    async createNewPost(title: string, description: string, image: string): Promise<PostEntity> {
        const newPost = this.repositoryPost.create({
            title: title,
            discription: description,
            image: image,
        })


        return this.repositoryPost.save(newPost)
    }

    async updateCurrentPost(postId: number, title: string, description: string, image: string): Promise<PostEntity> {
        const currentPost = await this.getPostById(postId)
        if (!currentPost) {
            throw new NotFoundException('There is no any post with this id')
        }

        currentPost.title = title
        currentPost.image = image
        currentPost.discription = description

        return this.repositoryPost.save(currentPost)
    }

    async deletePost(userId: number): Promise<void> {
        this.repositoryPost.delete({
            user: {id: userId}
        })
    }

}