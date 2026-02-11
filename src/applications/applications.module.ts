import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { ApplicationsService } from './applications.service';
import { ApplicationsController } from './applications.controller';
import { Application, ApplicationSchema } from './schemas/application.schema';
import { Job, JobSchema } from '../jobs/schemas/job.schema';
import { createCloudinaryStorage } from './cloudinary.config';
import { CloudinaryFileInterceptor } from './cloudinary-file.interceptor';

const storageFactory = {
  provide: 'CLOUDINARY_STORAGE',
  useFactory: (configService: ConfigService) => {
    return createCloudinaryStorage(configService);
  },
  inject: [ConfigService],
};

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Application.name, schema: ApplicationSchema },
      { name: Job.name, schema: JobSchema },
    ]),
  ],
  controllers: [ApplicationsController],
  providers: [ApplicationsService, storageFactory, CloudinaryFileInterceptor],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
