import z from "zod";

export const createSchemaUser = z.object({
    login: z.string(),
    email: z.string(),
    password: z.string(),
})

export type CreateNewUser = z.infer<typeof createSchemaUser>
export type ValidationExistsUser = z.infer<typeof createSchemaUser>



export interface UserReturnVaueAfterValidation {
    login: string
}