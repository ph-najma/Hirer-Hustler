import { Injectable, Inject, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

@Injectable()
export class CloudinaryFileInterceptor implements NestInterceptor {
  private fileInterceptor: NestInterceptor;

  constructor(@Inject('CLOUDINARY_STORAGE') private storage: CloudinaryStorage) {
    const FileInterceptorClass = FileInterceptor('file', { storage: this.storage });
    this.fileInterceptor = new FileInterceptorClass();
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> | Promise<Observable<any>> {
    return this.fileInterceptor.intercept(context, next);
  }
}
