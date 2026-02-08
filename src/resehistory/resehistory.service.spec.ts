import { Test, TestingModule } from '@nestjs/testing';
import { ResehistoryService } from './resehistory.service';

describe('ResehistoryService', () => {
  let service: ResehistoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResehistoryService],
    }).compile();

    service = module.get<ResehistoryService>(ResehistoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
