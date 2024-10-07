import { Injectable } from '@nestjs/common';
import { CreateNodeMonitoringDto } from './dto/create-node-monitoring.dto';
import { UpdateNodeMonitoringDto } from './dto/update-node-monitoring.dto';

@Injectable()
export class NodeMonitoringService {
  create(createNodeMonitoringDto: CreateNodeMonitoringDto) {
    return 'This action adds a new nodeMonitoring';
  }

  findAll() {
    return `This action returns all nodeMonitoring`;
  }

  findOne(id: number) {
    return `This action returns a #${id} nodeMonitoring`;
  }

  update(id: number, updateNodeMonitoringDto: UpdateNodeMonitoringDto) {
    return `This action updates a #${id} nodeMonitoring`;
  }

  remove(id: number) {
    return `This action removes a #${id} nodeMonitoring`;
  }
}
