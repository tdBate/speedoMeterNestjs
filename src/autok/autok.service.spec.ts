import { Test, TestingModule } from '@nestjs/testing';
import { AutokService } from './autok.service.js';

describe('AutokService', () => {
  let service: AutokService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AutokService],
    }).compile();

    service = module.get<AutokService>(AutokService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
