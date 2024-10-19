/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateNodeMonitoringDto } from './dto/create-node-monitoring.dto';
import { UpdateNodeMonitoringDto } from './dto/update-node-monitoring.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class NodeMonitoringService extends PrismaClient implements OnModuleInit{
  
  onModuleInit() {
    this.$connect();
  }
  
  update(id: number, updateNodeMonitoringDto: UpdateNodeMonitoringDto) {
    return this.nodeMonitoring.update({
      where:{nodeId:id}, 
      data: updateNodeMonitoringDto,
      include:{
        node:true
      }
    })
  }

  async getNodeMeasurement(id: number) {
    return this.nodeMonitoring.findUnique({
      where:{nodeId:id},
      include:{
        node:{
          select:{
            name:true,
            variable:true
          }
        }
      }
    })
  }

}
