/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsNumber, IsString } from "class-validator";

export class CreateNodeDto {

    @IsString()
    public name: string;

    @IsNumber()
    @Type(() => Number)
    public gatewayId: number;

    @IsNumber()
    @Type(() => Number)
    public variableId: number;

    @IsNumber()
    @Type(() => Number)
    public lat: number;

    @IsNumber()
    @Type(() => Number)
    public long: number;

}
