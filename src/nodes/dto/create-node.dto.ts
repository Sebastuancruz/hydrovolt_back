/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsNumber, IsString } from "class-validator";

export class CreateNodeDto {

    @IsString()
    public name: string;

    @IsNumber()
    @Type(() => Number)
    public gateway: number;

    @IsNumber()
    @Type(() => Number)
    public variable: number;

    @IsNumber()
    @Type(() => Number)
    public lat: number;

    @IsNumber()
    @Type(() => Number)
    public long: number;

}
