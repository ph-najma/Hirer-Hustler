import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';
import { CloudinaryFileInterceptor } from './cloudinary-file.interceptor';

@Controller('applications')
export class ApplicationsController {
  constructor(private applicationsService: ApplicationsService) {}

  @Post('job/:jobId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HUSTLER)
  @UseInterceptors(CloudinaryFileInterceptor)
  async create(
    @Param('jobId') jobId: string,
    @Body() createApplicationDto: CreateApplicationDto,
    @UploadedFile() file: any,
    @Request() req,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }
    // Cloudinary returns secure_url in the file object
    const fileUrl = file.secure_url || file.path;
    const fileName = file.originalname || file.filename;
    return this.applicationsService.create(
      createApplicationDto,
      jobId,
      req.user._id.toString(),
      fileUrl,
      fileName,
    );
  }

  @Get('my-applications')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HUSTLER)
  async findMyApplications(@Request() req) {
    return this.applicationsService.findByHustler(req.user._id.toString());
  }
}
