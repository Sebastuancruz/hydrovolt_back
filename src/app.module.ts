import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GatewaysModule } from './gateways/gateways.module';
import { NodesModule } from './nodes/nodes.module';
import { AuthModule } from './auth/auth.module';
import { VariablesModule } from './variables/variables.module';
import { NodeMonitoringModule } from './node-monitoring/node-monitoring.module';

@Module({
  imports: [
    GatewaysModule,
    NodesModule,
    AuthModule,
    VariablesModule,
    NodeMonitoringModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
