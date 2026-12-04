import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { AutokModule } from './autok/autok.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AutokModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
