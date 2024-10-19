/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsNumber } from "class-validator";

export class CreateNodeMonitoringDto {

    @IsNumber()
    @Type(() => Number)
    public nodeId: number;    

    @IsNumber()
    @Type(() => Number)
    public measurement:number;
}
