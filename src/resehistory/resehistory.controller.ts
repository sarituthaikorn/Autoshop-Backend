import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { ResehistoryService } from './resehistory.service';
import { Resehistory } from './resehostory.entity';
@Controller('resehistory') // Base URL: /Resehistorys 
export class ResehistoryController {
    constructor(private readonly ResehistorysService: ResehistoryService) { }
    @Get() // GET /Resehistorys - Get all 
    findAll(): Promise<Resehistory[]> {
        return this.ResehistorysService.findAll();
    }
    @Get(':id') // GET /Resehistorys/:id - Get one 
    findOne(@Param('id') id: string): Promise<Resehistory> {
        return this.ResehistorysService.findOne(parseInt(id));
    }
    @Post() // POST /Resehistorys - Create 
    create(@Body() Resehistory: Resehistory): Promise<Resehistory> {
        return this.ResehistorysService.create(Resehistory);
    }
    @Put(':id') // PUT /Resehistorys/:id - Update 
    update(@Param('id') id: string, @Body() Resehistory: Resehistory): Promise<Resehistory> {
        return this.ResehistorysService.update(parseInt(id), Resehistory);
    }
    @Delete(':id') // DELETE /Resehistorys/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.ResehistorysService.remove(parseInt(id));
    }
} 