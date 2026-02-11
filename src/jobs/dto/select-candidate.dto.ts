import { IsString, IsNotEmpty } from 'class-validator';

export class SelectCandidateDto {
  @IsString()
  @IsNotEmpty()
  applicationId: string;
}
