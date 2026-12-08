import { Type } from "class-transformer";
import { IsInt, IsOptional, Max, Min } from "class-validator";
import { number } from "joi";

export class PaginationDto {
    @IsOptional()
    @Type(() => number)
    @IsInt({ message: 'Page must be an integer' })
    @Min(1, { message: 'Page must be atleast 1' })
    page?: number = 1

    @IsOptional()
    @Type(() => number)
    @IsInt({ message: 'Limit must be an integer' })
    @Min(1, { message: 'Limit must be atleast 1' })
    @Max(100, { message: 'Limit cannot exceed 100' })
    limit?: number = 10
} 