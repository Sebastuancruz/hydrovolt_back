import { Test, TestingModule } from '@nestjs/testing';
import { NodeVariablesService } from './node-variables.service';

describe('NodeVariablesService', () => {
  let service: NodeVariablesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NodeVariablesService],
    }).compile();

    service = module.get<NodeVariablesService>(NodeVariablesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
