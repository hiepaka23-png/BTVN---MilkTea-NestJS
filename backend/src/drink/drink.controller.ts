import { Controller, Body, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { DrinkService } from './drink.service'
import { CreateDrinkDto} from './dto/create-drink.dto'
import { UpdateDrinkDto } from './dto/update-drink.dto'
@Controller('drinks')
export class DrinkController {
    constructor(private readonly drinkService:DrinkService) {}
    @Post()
    create(@Body() dto: CreateDrinkDto) {
        return this.drinkService.create(dto)
    }
    @Get()
    findAll(@Query('keyword') keyword?: string){
        return this.drinkService.findAll(keyword)

    }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.drinkService.findOne(id)
    }
    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateDrinkDto) {
        return this.drinkService.update(id, dto)
    }
    @Delete(':id')
    @HttpCode(204)
    async remove(@Param('id') id: string){
        await this.drinkService.remove(id);
    }
}
