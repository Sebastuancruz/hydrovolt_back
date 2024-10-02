import { Injectable } from '@nestjs/common';
import { CreateNodeVariableDto } from './dto/create-node-variable.dto';
import { UpdateNodeVariableDto } from './dto/update-node-variable.dto';

@Injectable()
export class NodeVariablesService {
  create(createNodeVariableDto: CreateNodeVariableDto) {
    return 'This action adds a new nodeVariable';
  }

  findAll() {
    return `This action returns all nodeVariables`;
  }

  findOne(id: number) {
    return `This action returns a #${id} nodeVariable`;
  }

  update(id: number, updateNodeVariableDto: UpdateNodeVariableDto) {
    return `This action updates a #${id} nodeVariable`;
  }

  remove(id: number) {
    return `This action removes a #${id} nodeVariable`;
  }
}
