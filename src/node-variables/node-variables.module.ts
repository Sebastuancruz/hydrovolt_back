import { Module } from '@nestjs/common';
import { NodeVariablesService } from './node-variables.service';
import { NodeVariablesController } from './node-variables.controller';

@Module({
  controllers: [NodeVariablesController],
  providers: [NodeVariablesService],
})
export class NodeVariablesModule {}
