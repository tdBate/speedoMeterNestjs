import { Test, TestingModule } from '@nestjs/testing';
import { AutokController } from './autok.controller.js';
import { AutokService } from './autok.service.js';

describe('AutokController', () => {
  let controller: AutokController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AutokController],
      providers: [AutokService],
    }).compile();

    controller = module.get<AutokController>(AutokController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
