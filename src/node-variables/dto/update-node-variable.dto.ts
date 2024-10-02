import { PartialType } from '@nestjs/swagger';
import { CreateNodeVariableDto } from './create-node-variable.dto';

export class UpdateNodeVariableDto extends PartialType(CreateNodeVariableDto) {}
