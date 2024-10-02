/* eslint-disable prettier/prettier */
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateNodeDto } from './dto/create-node.dto';
import { UpdateNodeDto } from './dto/update-node.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class NodesService  extends PrismaClient implements OnModuleInit{
  
  onModuleInit() {
    this.$connect()
  }

  create(createNodeDto: CreateNodeDto) {
    return ""
  }

  findAll() {
    return `This action returns all nodes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} node`;
  }

  update(id: number, updateNodeDto: UpdateNodeDto) {
    return `This action updates a #${id} node`;
  }

  remove(id: number) {
    return `This action removes a #${id} node`;
  }
}
