import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EpisodesModule } from './episodes/episodes.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [EpisodesModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
