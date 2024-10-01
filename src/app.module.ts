import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GatewaysModule } from './gateways/gateways.module';
import { NodesModule } from './nodes/nodes.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [GatewaysModule, NodesModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
