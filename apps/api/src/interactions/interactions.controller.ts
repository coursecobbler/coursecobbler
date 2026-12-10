import { UseGuards, Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiKeyGuard } from '../auth/api-key.guard';
import { InteractionsService } from './interactions.service';
import { CreateInteractionDto } from './dto/create-interaction.dto';
import { AnswerInteractionDto } from './dto/answer-interaction.dto';

@Controller('episodes/:episodeId/interactions')
export class InteractionsController {
  constructor(private readonly interactionsService: InteractionsService) {}
  @UseGuards(ApiKeyGuard)
  @Post()
  create(
    @Param('episodeId') episodeId: string,
    @Body() createInteractionDto: CreateInteractionDto,
  ) {
    return this.interactionsService.create(episodeId, createInteractionDto);
  }

  @Get()
  findAll(@Param('episodeId') episodeId: string) {
    return this.interactionsService.findAll(episodeId);
  }

  @Post(':id/answer')
  answer( 
    @Param('episodeId')episodeId:string,
    @Param('id')id:string,
    @Body()answerInteractionDto: AnswerInteractionDto
  )
  {
    return this.interactionsService.answer(episodeId, id, answerInteractionDto.optionIndex);
  }

}
