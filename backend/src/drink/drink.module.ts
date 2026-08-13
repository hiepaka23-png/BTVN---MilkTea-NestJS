import { Module } from '@nestjs/common';
import { DrinkController } from './drink.controller';
import { DrinkService } from './drink.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Drink, DrinkSchema } from './entities/drink.entity';
import { DRINK_REPOSITORY} from './drink.repository.interface'
import { MongooseDrinkRepository} from './mongoose-drink.repository'
import { InMemoryDrinkRepository } from './in-memory-drink.repository';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Drink.name, schema: DrinkSchema }
    ])
  ],
  controllers: [DrinkController],
  providers: [DrinkService, {provide:DRINK_REPOSITORY, useClass:InMemoryDrinkRepository}]
})
export class DrinkModule {}
