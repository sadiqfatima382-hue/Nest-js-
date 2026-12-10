import { IsOptional, IsString, MaxLength } from "class-validator";
import { PaginationDto } from "../../pagination/dto/pagination.dto.js";

export class findPostdQueryDto extends PaginationDto{
    @IsOptional()
    @IsString({message:'Title must be a string'})
    @MaxLength(100, {message:`Title search cann't exceed 100 characters`})
    title?:string
}