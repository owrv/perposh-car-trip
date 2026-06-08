import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RideController } from './ride/ride.controller';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { GoogleConfig } from './services/google.config';
import { GoogleRoutesService } from './services/google-routes.service';

@Module({
  imports: [
    HttpModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [AppController, RideController],
  providers: [
    AppService,
    GoogleConfig,
    GoogleRoutesService,
  ],
})
export class AppModule {}
