import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Application, ApplicationDocument } from './schemas/application.schema';
import { CreateApplicationDto } from './dto/create-application.dto';
import { Job, JobDocument, JobStatus } from '../jobs/schemas/job.schema';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name) private applicationModel: Model<ApplicationDocument>,
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
  ) {}

  async create(
    createApplicationDto: CreateApplicationDto,
    jobId: string,
    hustlerId: string,
    fileUrl: string,
    fileName: string,
  ): Promise<ApplicationDocument> {
    const job = await this.jobModel.findById(jobId).exec();
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    if (job.status !== JobStatus.OPEN) {
      throw new BadRequestException('Job is no longer accepting applications');
    }

    // Check if user already applied
    const existingApplication = await this.applicationModel.findOne({
      jobId,
      hustlerId,
    }).exec();
    if (existingApplication) {
      throw new BadRequestException('You have already applied to this job');
    }

    const application = new this.applicationModel({
      ...createApplicationDto,
      jobId,
      hustlerId,
      fileUrl,
      fileName,
    });
    return application.save();
  }

  async findByHustler(hustlerId: string): Promise<ApplicationDocument[]> {
    return this.applicationModel.find({ hustlerId }).populate('jobId').exec();
  }

  async findByJob(jobId: string): Promise<ApplicationDocument[]> {
    return this.applicationModel.find({ jobId }).populate('hustlerId', 'name email').exec();
  }
}
