import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { DrinkModule } from './drink/drink.module';

@Module({
  imports: [ ConfigModule.forRoot({isGlobal: true}),MongooseModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
      uri: config.get<string>('MONGODB_URI')
    })
  }),DrinkModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
