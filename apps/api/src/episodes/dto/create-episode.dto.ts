import { IsString, IsNotEmpty, IsArray, IsOptional} from 'class-validator';

export class CreateEpisodeDto {
  @IsString()
  @IsNotEmpty()
  title: string;
  @IsString()
  @IsNotEmpty()
  mediaFile: string; // just the file name, e.g. "sample.mp4"

  @IsArray()
  @IsOptional()
  requiredRegions?:{id:string, start:number, end:number, label:string}[]
}
