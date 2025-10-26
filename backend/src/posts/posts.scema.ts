import z from "zod";

export const updatePostSchema = z.object({
    id: z.number(),
    title: z.string(),
    description: z.string(),
    image: z.string()
})


export type PostNewType = z.infer<typeof updatePostSchema>



export const createNewPostSchema = z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    userId: z.number()
})

export type NewPostType = z.infer<typeof createNewPostSchema>


export interface GetAllPosts {
    id: number,
    title: string,
    description: string,
    image: string,
    userId: number,
    likeCount: number,
    commentsCount: number,
    createdAt: string,
    isLiked: boolean
}