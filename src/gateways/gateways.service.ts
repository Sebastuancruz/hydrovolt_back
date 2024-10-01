/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { PaginationDto } from './../common/index';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateGatewayDto } from './dto/create-gateway.dto';
import { UpdateGatewayDto } from './dto/update-gateway.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class GatewaysService extends PrismaClient implements OnModuleInit{

  onModuleInit() {
    this.$connect();
  }

  create(createGatewayDto: CreateGatewayDto) {
    return this.gateway.create({
      data: createGatewayDto
    })
  }

  async findAll(paginationDto: PaginationDto) {

    const { limit, page } = paginationDto;

    const total = await this.gateway.count({where: { status: true }});
    const lastPage = Math.ceil(total / limit);

    return {
      data: await this.gateway.findMany({
        take: limit,
        skip: (page - 1) * limit,
        where: { status: true }
      }),
      meta:{
        total,
        page,
        lastPage,
      }
    }
  }

  findOne(id: number) {

    const gateway = this.gateway.findFirst({
      where: { id, status: true }
    })

    if(!gateway){
      throw new Error('Gateway not found');
    }

    return gateway;
  }

  async update(id: number, updateGatewayDto: UpdateGatewayDto) {

    await this.findOne(id);

    return this.gateway.update({
      where: { id },
      data: updateGatewayDto
    })
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.gateway.update({
      where: { id },
      data: { status: false }
    })
  }
}
