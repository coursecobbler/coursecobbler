import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EpisodesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createEpisodeDto: CreateEpisodeDto) {
    const episode = await this.prisma.episode.create({
      data: createEpisodeDto,
    });
    return episode;
  }

  findAll() {
    return this.prisma.episode.findMany();
  }
  async findOne(id: string) {
    const episode = await this.prisma.episode.findUnique({ where: { id } });
    if (!episode) {
      throw new NotFoundException(`Episode ${id} not found`);
    }
    return episode;
  }

  async update(id: string, updateEpisodeDto: UpdateEpisodeDto) {
    await this.findOne(id);
    const episodeUpdate = await this.prisma.episode.update({
      where: { id },
      data: updateEpisodeDto,
    });
    return episodeUpdate;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.episode.delete({ where: { id } });
  }
}
