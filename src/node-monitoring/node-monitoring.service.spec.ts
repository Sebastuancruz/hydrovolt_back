import { Test, TestingModule } from '@nestjs/testing';
import { NodeMonitoringService } from './node-monitoring.service';

describe('NodeMonitoringService', () => {
  let service: NodeMonitoringService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NodeMonitoringService],
    }).compile();

    service = module.get<NodeMonitoringService>(NodeMonitoringService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
