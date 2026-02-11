import { IsString, IsNotEmpty, IsNumber, IsArray, IsOptional, Min } from 'class-validator';

export class CreateJobDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  budget: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  requiredSkills?: string[];
}
