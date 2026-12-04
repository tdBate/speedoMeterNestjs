import { Module } from '@nestjs/common';
import { AutokService } from './autok.service.js';
import { AutokController } from './autok.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [AutokController],
  providers: [AutokService],
})
export class AutokModule { }
