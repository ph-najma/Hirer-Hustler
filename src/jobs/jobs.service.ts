import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Job, JobDocument, JobStatus } from './schemas/job.schema';
import { CreateJobDto } from './dto/create-job.dto';
import { Application, ApplicationDocument } from '../applications/schemas/application.schema';

@Injectable()
export class JobsService {
  constructor(
    @InjectModel(Job.name) private jobModel: Model<JobDocument>,
    @InjectModel(Application.name) private applicationModel: Model<ApplicationDocument>,
  ) {}

  async create(createJobDto: CreateJobDto, hirerId: string): Promise<JobDocument> {
    const job = new this.jobModel({
      ...createJobDto,
      hirerId,
    });
    return job.save();
  }

  async findAllOpen(): Promise<JobDocument[]> {
    return this.jobModel.find({ status: JobStatus.OPEN }).populate('hirerId', 'name email').exec();
  }

  async findOne(id: string): Promise<JobDocument> {
    const job = await this.jobModel.findById(id).populate('hirerId', 'name email').exec();
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    return job;
  }

  async findByHirer(hirerId: string): Promise<JobDocument[]> {
    return this.jobModel.find({ hirerId }).populate('hirerId', 'name email').exec();
  }

  async getApplicants(jobId: string, hirerId: string): Promise<ApplicationDocument[]> {
    const job = await this.jobModel.findById(jobId).exec();
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    if (job.hirerId.toString() !== hirerId) {
      throw new UnauthorizedException('You can only view applicants for your own jobs');
    }
    return this.applicationModel.find({ jobId }).populate('hustlerId', 'name email').exec();
  }

  async selectCandidate(jobId: string, applicationId: string, hirerId: string): Promise<JobDocument> {
    const job = await this.jobModel.findById(jobId).exec();
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    if (job.hirerId.toString() !== hirerId) {
      throw new UnauthorizedException('You can only select candidates for your own jobs');
    }

    const application = await this.applicationModel.findById(applicationId).exec();
    if (!application) {
      throw new NotFoundException('Application not found');
    }
    if (application.jobId.toString() !== jobId) {
      throw new UnauthorizedException('Application does not belong to this job');
    }

    job.selectedHustlerId = application.hustlerId;
    job.status = JobStatus.IN_PROGRESS;
    return job.save();
  }
}
