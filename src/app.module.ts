import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { ItemsController } from './items/items.controller';
import { ItemsService } from './items/items.service';
import { AppController } from './app.controller';

@Module({
  controllers: [AppController, HealthController, ItemsController],
  providers: [ItemsService],
})
export class AppModule {}
