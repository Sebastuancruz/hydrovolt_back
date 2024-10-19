import { Public } from './../auth/public.decorator';
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NodeMonitoringService } from './node-monitoring.service';
import { CreateNodeMonitoringDto } from './dto/create-node-monitoring.dto';
import { UpdateNodeMonitoringDto } from './dto/update-node-monitoring.dto';

@Controller('node-monitoring')
export class NodeMonitoringController {
  constructor(private readonly nodeMonitoringService: NodeMonitoringService) {}

  @Public()
  @Patch(':id')
  updateNodeMesurement(@Param('id') id:string, @Body() updateNodeMonitoringDto: UpdateNodeMonitoringDto) {
    return this.nodeMonitoringService.update(+id, updateNodeMonitoringDto);
  }

  @Public()
  @Get(':id')
  nodeMeasurement(@Param('id') id:string) {
    return this.nodeMonitoringService.getNodeMeasurement(+id);
  }
}
