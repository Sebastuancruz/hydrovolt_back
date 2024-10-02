import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NodeVariablesService } from './node-variables.service';
import { CreateNodeVariableDto } from './dto/create-node-variable.dto';
import { UpdateNodeVariableDto } from './dto/update-node-variable.dto';

@Controller('node-variables')
export class NodeVariablesController {
  constructor(private readonly nodeVariablesService: NodeVariablesService) {}

  @Post()
  create(@Body() createNodeVariableDto: CreateNodeVariableDto) {
    return this.nodeVariablesService.create(createNodeVariableDto);
  }

  @Get()
  findAll() {
    return this.nodeVariablesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.nodeVariablesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNodeVariableDto: UpdateNodeVariableDto) {
    return this.nodeVariablesService.update(+id, updateNodeVariableDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.nodeVariablesService.remove(+id);
  }
}
