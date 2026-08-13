import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class Topping {
    @Prop({ required: true })
    name!: string;

    @Prop({ required: true })
    quantity!: number;

    @Prop({ required: true })
    unit!: string;
}

export const ToppingSchema = SchemaFactory.createForClass(Topping);

@Schema({
    toJSON: {
        virtuals: true,
        transform: (_doc, ret: Record<string, any>) => {
            ret['id'] = ret['_id'].toString();

            delete ret['_id'];
            delete ret['__v'];
        },
    },
})
export class Drink {
    @Prop({ required: true })
    name!: string;

    @Prop({ required: true })
    description!: string;

    @Prop({ required: true })
    giaCoBan!: number;

    @Prop({ default: '' })
    imgUrl!: string;

    @Prop({ default: false })
    isPopular!: boolean;

    @Prop({
        type: [ToppingSchema],
        default: [],
    })
    toppings!: Topping[];

    @Prop({ required: true })
    authorEmail!: string;
}

export type DrinkDocument = Drink & Document;

export const DrinkSchema = SchemaFactory.createForClass(Drink);