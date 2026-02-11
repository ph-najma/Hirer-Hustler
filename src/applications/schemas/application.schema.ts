import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ApplicationDocument = Application & Document;

@Schema({ timestamps: true })
export class Application {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Job' })
  jobId: Types.ObjectId;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  hustlerId: Types.ObjectId;

  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  expectedCost: number;

  @Prop({ required: true })
  fileUrl: string;

  @Prop()
  fileName: string;
}

export const ApplicationSchema = SchemaFactory.createForClass(Application);
