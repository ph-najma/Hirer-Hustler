import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateApplicationDto {
  @IsString()
  @IsNotEmpty()
  message: string;
  @Type(() => Number)

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  expectedCost: number;
  
}
