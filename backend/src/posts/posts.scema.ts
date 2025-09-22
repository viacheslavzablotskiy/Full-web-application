import z from "zod";

export const createNewPostSchema = z.object({
    title: z.string(),
    description: z.string(),
    image: z.string()
})


export type PostNewType = z.infer<typeof createNewPostSchema>