/* eslint-disable prettier/prettier */
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateVariableDto } from './dto/create-variable.dto';
import { UpdateVariableDto } from './dto/update-variable.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class VariablesService extends PrismaClient implements OnModuleInit{
  onModuleInit() {
    this.$connect();
  }

  create(createVariableDto: CreateVariableDto) {
    return this.variables.create({
      data:createVariableDto
    });
  }

  findAll() {
    return this.variables.findMany({
      where:{status:true}
    });
  }

  findOne(id: number) {
    return this.variables.findFirst({
      where:{id, status:true}
    })
  }

  update(id: number, updateVariableDto: UpdateVariableDto) {
    return this.variables.update({
      where:{id},
      data:updateVariableDto
    })
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.variables.update({
      where: { id },
      data: { status: false }
    })
  }
}
