import {
    Injectable,
    OnModuleInit,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
    Model,
    Types,
} from 'mongoose';

import {
    Drink,
    DrinkDocument,
} from './entities/drink.entity';

import { DrinkRepository } from './drink.repository.interface';

import { CreateDrinkDto } from './dto/create-drink.dto';
import { UpdateDrinkDto } from './dto/update-drink.dto';

import { SEED_DRINKS } from './drink.seed';

@Injectable()
export class MongooseDrinkRepository
    implements DrinkRepository, OnModuleInit {
    constructor(
        @InjectModel(Drink.name)
        private readonly drinkModel: Model<DrinkDocument>,
    ) { }

    async onModuleInit(): Promise<void> {
        const count =
            await this.drinkModel.countDocuments();

        if (count === 0) {
            await this.drinkModel.insertMany(SEED_DRINKS);
        }
    }

    async create(
        dto: CreateDrinkDto,
    ): Promise<Drink> {
        const drink = new this.drinkModel(dto);

        return drink.save();
    }

    findAll(keyword?: string): Promise<Drink[]> {
        const key = keyword?.trim();

        if (!key) {
            return this.drinkModel.find().exec();
        }

        return this.drinkModel
            .find({
                name: {
                    $regex: key,
                    $options: 'i',
                },
            })
            .exec();
    }

    async findOne(
        id: string,
    ): Promise<Drink | null> {
        if (!Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.drinkModel
            .findById(id)
            .exec();
    }

    async update(
        id: string,
        dto: UpdateDrinkDto,
    ): Promise<Drink | null> {
        if (!Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.drinkModel
            .findByIdAndUpdate(id, dto, {
                new: true,
            })
            .exec();
    }

    async remove(
        id: string,
    ): Promise<Drink | null> {
        if (!Types.ObjectId.isValid(id)) {
            return null;
        }

        return this.drinkModel
            .findByIdAndDelete(id)
            .exec();
    }
}