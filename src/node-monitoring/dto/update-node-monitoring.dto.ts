/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateNodeMonitoringDto } from './create-node-monitoring.dto';

export class UpdateNodeMonitoringDto extends PartialType(CreateNodeMonitoringDto) {}
