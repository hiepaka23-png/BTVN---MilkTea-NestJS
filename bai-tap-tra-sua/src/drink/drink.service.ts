import {
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import {
  Drink,
  DrinkDocument,
} from './entities/drink.entity';

import { CreateDrinkDto } from './dto/create-drink.dto';
import { UpdateDrinkDto } from './dto/update-drink.dto';
import { SEED_DRINKS } from './drink.seed';

@Injectable()
export class DrinkService implements OnModuleInit {
  constructor(
    @InjectModel(Drink.name)
    private readonly drinkModel: Model<DrinkDocument>,
  ) {}

  // SEED
  async onModuleInit(): Promise<void> {
    const count = await this.drinkModel.countDocuments();

    if (count === 0) {
      await this.drinkModel.insertMany(SEED_DRINKS);
      console.log('Đã seed 3 món trà sữa');
    }
  }

  // CREATE
  async create(dto: CreateDrinkDto): Promise<Drink> {
    const drink = new this.drinkModel(dto);

    return drink.save();
  }

  // GET ALL + SEARCH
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

  // GET ONE
  async findOne(id: string): Promise<Drink> {
    const drink = Types.ObjectId.isValid(id)
      ? await this.drinkModel.findById(id).exec()
      : null;

    if (!drink) {
      throw new NotFoundException(
        `Drink with id ${id} not found`,
      );
    }

    return drink;
  }

  // UPDATE
  async update(
    id: string,
    dto: UpdateDrinkDto,
  ): Promise<Drink> {
    const drink = Types.ObjectId.isValid(id)
      ? await this.drinkModel
          .findByIdAndUpdate(id, dto, {
            new: true,
          })
          .exec()
      : null;

    if (!drink) {
      throw new NotFoundException(
        `Drink with id ${id} not found`,
      );
    }

    return drink;
  }

  // DELETE
  async remove(id: string): Promise<void> {
    const drink = Types.ObjectId.isValid(id)
      ? await this.drinkModel
          .findByIdAndDelete(id)
          .exec()
      : null;

    if (!drink) {
      throw new NotFoundException(
        `Drink with id ${id} not found`,
      );
    }
  }
}