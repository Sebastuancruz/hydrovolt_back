import { Test, TestingModule } from '@nestjs/testing';
import { NodeVariablesController } from './node-variables.controller';
import { NodeVariablesService } from './node-variables.service';

describe('NodeVariablesController', () => {
  let controller: NodeVariablesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NodeVariablesController],
      providers: [NodeVariablesService],
    }).compile();

    controller = module.get<NodeVariablesController>(NodeVariablesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
