import { Test, TestingModule } from '@nestjs/testing';
import { Userervice } from './user.service';

describe('Userervice', () => {
  let service: Userervice;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Userervice],
    }).compile();

    service = module.get<Userervice>(Userervice);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
