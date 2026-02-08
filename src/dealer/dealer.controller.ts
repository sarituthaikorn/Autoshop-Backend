import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { DealerService } from './dealer.service';
import { Dealer } from './dealer.entity';
@Controller('dealer') // Base URL: /dealer 
export class DealerController {
    constructor(private readonly DealerService: DealerService) { }
    @Get() // GET /dealer - Get all 
    findAll(): Promise<Dealer[]> {
        return this.DealerService.findAll();
    }
    @Get(':id') // GET /Dealers/:id - Get one 
    findOne(@Param('id') id: string): Promise<Dealer> {
        return this.DealerService.findOne(parseInt(id));
    }
    @Post() // POST /Dealers - Create 
    create(@Body() Dealer: Dealer): Promise<Dealer> {
        return this.DealerService.create(Dealer);
    }
    @Put(':id') // PUT /Dealers/:id - Update 
    update(@Param('id') id: string, @Body() Dealer: Dealer): Promise<Dealer> {
        return this.DealerService.update(parseInt(id), Dealer);
    }
    @Delete(':id') // DELETE /Dealers/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.DealerService.remove(parseInt(id));
    }
}