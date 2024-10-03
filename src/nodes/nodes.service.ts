/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateNodeDto } from './dto/create-node.dto';
import { UpdateNodeDto } from './dto/update-node.dto';
import { PrismaClient } from '@prisma/client';
import { PaginationDto } from 'src/common';

@Injectable()
export class NodesService  extends PrismaClient implements OnModuleInit{
  
  onModuleInit() {
    this.$connect()
  }

  findVariable(id:number){

    const variableData = this.variables.findFirst({
      where:{id}
    })

    return variableData;
  }

  async create(createNodeDto: CreateNodeDto) {

    const { gatewayId } = createNodeDto;

    const gatewayExist = this.gateway.findFirst({
      where: { id:gatewayId, status: true }
    })

    if(!gatewayExist){
      throw new Error('Gateway no disponoble');
    }
    

    return this.nodes.create({
      data:createNodeDto
    })

  }

  async findAll(paginationDto: PaginationDto) {
    const { limit, page } = paginationDto;
  
    const total = await this.nodes.count({ where: { status: true } });
    const lastPage = Math.ceil(total / limit);
  
    return {
      data: await this.nodes.findMany({
        take: limit,
        skip: (page - 1) * limit,
        where: { status: true },
        include: {
          variable: true,
          gateway: true
        },
      }),
      meta: {
        total,
        page,
        lastPage,
      },
    };
  }

  findOne(id: number) {
    const node = this.nodes.findFirst({
      where: { id, status: true },
      include:{
        variable: true,
        gateway: true
      }
    })

    if(!node){
      throw new Error('Nodo no encontrado');
    }

    return node;
  }



  async update(id: number, updateNodeDto: UpdateNodeDto) {

    await this.findOne(id);

    return this.nodes.update({
      where: { id },
      data: updateNodeDto, 
      include:{
        variable: true,
        gateway: true
      }
    })
  }

 async remove(id: number) {
    await this.findOne(id);

    return this.nodes.update({
      where: { id },
      data: { status: false }
    })
  }
}
