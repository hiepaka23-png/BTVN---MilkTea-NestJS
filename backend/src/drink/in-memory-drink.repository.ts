import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { DrinkRepository } from './drink.repository.interface';
import { Drink } from './entities/drink.entity';
import { CreateDrinkDto } from './dto/create-drink.dto';
import { UpdateDrinkDto } from './dto/update-drink.dto';
import { SEED_DRINKS } from './drink.seed';
type MemoryDrink = Drink & {
    id: string;
};
@Injectable()
export class InMemoryDrinkRepository
    implements DrinkRepository {
    private drinks: MemoryDrink[] = SEED_DRINKS.map((drink) => ({ ...drink, id: randomUUID(),}));
    async create(
        dto: CreateDrinkDto,
    ): Promise<Drink> {
        const drink: MemoryDrink = {
            id: randomUUID(),
            name: dto.name,
            description: dto.description,
            giaCoBan: dto.giaCoBan,
            imgUrl: dto.imgUrl ?? '',
            isPopular: dto.isPopular ?? false,
            toppings: dto.toppings ?? [],

            authorEmail: dto.authorEmail,
        };
        this.drinks.push(drink);
        return drink;
    }
    async findAll(
        keyword?: string,
    ): Promise<Drink[]> {
        const key = keyword
            ?.trim()
            .toLowerCase();
        if (!key) {
            return this.drinks;
        }
        return this.drinks.filter((drink) =>
            drink.name
                .toLowerCase()
                .includes(key),
        );
    }

    async findOne(
        id: string,
    ): Promise<Drink | null> {
        return (
            this.drinks.find(
                (drink) => drink.id === id,
            ) ?? null
        );
    }

    async update(
        id: string,
        dto: UpdateDrinkDto,
    ): Promise<Drink | null> {
        const drink =
            this.drinks.find(
                (drink) => drink.id === id,
            );

        if (!drink) {
            return null;
        }

        Object.assign(drink, dto);

        return drink;
    }

    async remove(
        id: string,
    ): Promise<Drink | null> {
        const index =
            this.drinks.findIndex(
                (drink) => drink.id === id,
            );

        if (index === -1) {
            return null;
        }

        const [deleted] =
            this.drinks.splice(index, 1);

        return deleted;
    }
}