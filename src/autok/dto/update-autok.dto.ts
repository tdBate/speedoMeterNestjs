import { PartialType } from '@nestjs/mapped-types';
import { CreateAutokDto } from './create-autok.dto.js';

export class UpdateAutokDto extends PartialType(CreateAutokDto) {}
