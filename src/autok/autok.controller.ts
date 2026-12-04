import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AutokService } from './autok.service.js';
import { CreateAutokDto } from './dto/create-autok.dto.js';
import { UpdateAutokDto } from './dto/update-autok.dto.js';

@Controller('autok')
export class AutokController {
  constructor(private readonly autokService: AutokService) { }

  @Post()
  create(@Body() createAutokDto: CreateAutokDto) {
    return this.autokService.create(createAutokDto);
  }

  @Get()
  findAll() {
    return this.autokService.findAll();
  }

  @Get("active")
  active() {
    return this.autokService.getActive();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.autokService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAutokDto: UpdateAutokDto) {
    return this.autokService.update(+id, updateAutokDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.autokService.remove(+id);
  }
}
