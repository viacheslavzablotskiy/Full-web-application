declare global {
    namespace Express { 
        export interface Request {
            user?: {
                login: string,
                id: number
            }
        }
    }
}