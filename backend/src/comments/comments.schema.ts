import z from "zod";


export const CommentsSchema = z.object({
    userId: z.number(),
    postId: z.number(),
    message: z.string().min(1)
})


export type thisCommentsSchema = z.infer<typeof CommentsSchema>


export const updateCommentSchema = z.object({
    id: z.number(),
    message: z.string().min(1)
})

export type  updateCommentsSchema = z.infer<typeof updateCommentSchema>