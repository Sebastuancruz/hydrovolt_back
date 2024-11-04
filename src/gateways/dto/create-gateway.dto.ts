/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsNumber, IsString } from "class-validator";

export class CreateGatewayDto {

    @IsString()
    public name: string;

    // @IsNumber()
    // @Type(() => Number)
    // public user: number;

}
