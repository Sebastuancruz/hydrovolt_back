import { Module } from '@nestjs/common';
import { NodeMonitoringService } from './node-monitoring.service';
import { NodeMonitoringController } from './node-monitoring.controller';

@Module({
  controllers: [NodeMonitoringController],
  providers: [NodeMonitoringService],
})
export class NodeMonitoringModule {}
