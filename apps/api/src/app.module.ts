import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EpisodesModule } from './episodes/episodes.module';
import { PrismaModule } from './prisma/prisma.module';
import { InteractionsModule } from './interactions/interactions.module';

@Module({
  imports: [EpisodesModule, PrismaModule, InteractionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
