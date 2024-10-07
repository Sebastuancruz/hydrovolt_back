import { Test, TestingModule } from '@nestjs/testing';
import { NodeMonitoringController } from './node-monitoring.controller';
import { NodeMonitoringService } from './node-monitoring.service';

describe('NodeMonitoringController', () => {
  let controller: NodeMonitoringController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NodeMonitoringController],
      providers: [NodeMonitoringService],
    }).compile();

    controller = module.get<NodeMonitoringController>(NodeMonitoringController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
