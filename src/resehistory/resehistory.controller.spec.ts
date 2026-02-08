import { Test, TestingModule } from '@nestjs/testing';
import { ResehistoryController } from './resehistory.controller';

describe('ResehistoryController', () => {
  let controller: ResehistoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResehistoryController],
    }).compile();

    controller = module.get<ResehistoryController>(ResehistoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
