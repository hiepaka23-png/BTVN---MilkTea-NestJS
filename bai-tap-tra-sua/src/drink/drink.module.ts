import { Module } from '@nestjs/common';
import { DrinkController } from './drink.controller';
import { DrinkService } from './drink.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Drink, DrinkSchema } from './entities/drink.entity';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Drink.name, schema: DrinkSchema }
    ])
  ],
  controllers: [DrinkController],
  providers: [DrinkService]
})
export class DrinkModule {}
