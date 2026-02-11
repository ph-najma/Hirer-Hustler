import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { SelectCandidateDto } from './dto/select-candidate.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';

@Controller('jobs')
export class JobsController {
  constructor(private jobsService: JobsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HIRER)
  async create(@Body() createJobDto: CreateJobDto, @Request() req) {
    return this.jobsService.create(createJobDto, req.user._id.toString());
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HUSTLER)
  async findAllOpen(@Request() req) {
    return this.jobsService.findAllOpen();
  }

  @Get('my-jobs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HIRER)
  async findMyJobs(@Request() req) {
    return this.jobsService.findByHirer(req.user._id.toString());
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return this.jobsService.findOne(id);
  }

  @Get(':id/applicants')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HIRER)
  async getApplicants(@Param('id') id: string, @Request() req) {
    return this.jobsService.getApplicants(id, req.user._id.toString());
  }

  @Post(':id/select-candidate')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.HIRER)
  async selectCandidate(@Param('id') id: string, @Body() selectCandidateDto: SelectCandidateDto, @Request() req) {
    return this.jobsService.selectCandidate(id, selectCandidateDto.applicationId, req.user._id.toString());
  }
}
