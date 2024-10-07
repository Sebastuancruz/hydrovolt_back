import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NodeMonitoringService } from './node-monitoring.service';
import { CreateNodeMonitoringDto } from './dto/create-node-monitoring.dto';
import { UpdateNodeMonitoringDto } from './dto/update-node-monitoring.dto';

@Controller('node-monitoring')
export class NodeMonitoringController {
  constructor(private readonly nodeMonitoringService: NodeMonitoringService) {}

  @Post()
  create(@Body() createNodeMonitoringDto: CreateNodeMonitoringDto) {
    return this.nodeMonitoringService.create(createNodeMonitoringDto);
  }

  @Get()
  findAll() {
    return this.nodeMonitoringService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nodeMonitoringService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNodeMonitoringDto: UpdateNodeMonitoringDto) {
    return this.nodeMonitoringService.update(+id, updateNodeMonitoringDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nodeMonitoringService.remove(+id);
  }
}
