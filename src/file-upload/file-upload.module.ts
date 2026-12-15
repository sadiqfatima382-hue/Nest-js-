import { Module } from '@nestjs/common';
import { FileUploadService } from './file-upload.service.js';
import { FileUploadController } from './file-upload.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([File]), CloudinaryModule],
  controllers: [FileUploadController],
  providers: [FileUploadService],
})
export class FileUploadModule {}
