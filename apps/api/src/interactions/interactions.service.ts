import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateInteractionDto } from './dto/create-interaction.dto';
import { UpdateInteractionDto } from './dto/update-interaction.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InteractionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(episodeId: string, createInteractionDto: CreateInteractionDto) {
    // 1. make sure the episode exists (or 404)
    const episode = await this.prisma.episode.findUnique({
      where: { id: episodeId },
    });
    if (!episode) {
      throw new NotFoundException(`Episode ${episodeId} not found`);
    }

    // 2. create the interaction with the dto + episodeId
    const interaction = await this.prisma.interaction.create({
      data: {
        ...createInteractionDto,
        episodeId,
      },
    });

    // 3. return it
    return interaction;
  }

  async findAll(episodeId: string) {
    // 1. find interactions where episodeId matches, ordered by time
    const interactions = await this.prisma.interaction.findMany({
      where: { episodeId },
      orderBy: { time: 'asc' },
    });
    const interactionsClean = interactions.map((interaction)=>{ 
      const {answerIndex, ...safeConfig} = interaction.config as Record<string, unknown>;
      return {...interaction,config:safeConfig};
    });
    return interactionsClean;
  }

  findOne(id: number) {
    return `This action returns a #${id} interaction`;
  }

  update(id: number, updateInteractionDto: UpdateInteractionDto) {
    return `This action updates a #${id} interaction`;
  }

  remove(id: number) {
    return `This action removes a #${id} interaction`;
  }
}
