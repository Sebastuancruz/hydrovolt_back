/* eslint-disable prettier/prettier */
import { IsString } from "class-validator";

export class CreateVariableDto {
    @IsString()
    description: string;
}
