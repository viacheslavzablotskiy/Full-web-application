import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { ZodError, type ZodSchema } from "zod";


@Injectable()
export class ZodValidationPipe implements PipeTransform {
    constructor (
        private schema: ZodSchema
    ) {}


    transform(value: any, metadata: ArgumentMetadata) {
        try {
            const parsedValue = this.schema.parse(value)
            return parsedValue
        } catch(err) {  
            if (err instanceof ZodError) {
                throw new BadRequestException(err)
            }
            throw new BadRequestException('Validation falied')
        }
    }
}