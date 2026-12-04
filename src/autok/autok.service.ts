import { Get, Injectable } from '@nestjs/common';
import { CreateAutokDto } from './dto/create-autok.dto.js';
import { UpdateAutokDto } from './dto/update-autok.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AutokService {
  constructor(private readonly db: PrismaService) { }

  create(createAutokDto: CreateAutokDto) {
    return this.db.speedingTicket.create({ data: createAutokDto })
  }

  findAll() {
    return this.db.speedingTicket.findMany();
  }

  findOne(id: number) {
    return this.db.speedingTicket.findUniqueOrThrow({ where: { id } });
  }

  update(id: number, updateAutokDto: UpdateAutokDto) {
    return this.db.speedingTicket.update({
      data: updateAutokDto,
      where: { id }
    });
  }

  remove(id: number) {
    return this.db.speedingTicket.delete({ where: { id } })
  }

  getActive() {
    return this.db.speedingTicket.findMany({ where: { active: true } });
  }
}
