import { IsOptional, IsString, MaxLength } from "class-validator";

export class uploadFileDto{
    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?: string;
}