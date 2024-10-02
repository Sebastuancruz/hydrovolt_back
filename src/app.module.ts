import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GatewaysModule } from './gateways/gateways.module';
import { NodesModule } from './nodes/nodes.module';
import { AuthModule } from './auth/auth.module';
import { NodeVariablesModule } from './node-variables/node-variables.module';

@Module({
  imports: [GatewaysModule, NodesModule, AuthModule, NodeVariablesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
