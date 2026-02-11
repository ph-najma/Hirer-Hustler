import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobDocument = Job & Document;

export enum JobStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Job {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  hirerId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  budget: number;

  @Prop({ type: [String], default: [] })
  requiredSkills: string[];

  @Prop({ enum: JobStatus, default: JobStatus.OPEN })
  status: JobStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', default: null })
  selectedHustlerId: Types.ObjectId | null;
}

export const JobSchema = SchemaFactory.createForClass(Job);
