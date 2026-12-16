import { Module } from '@nestjs/common';
import { FileUploadService } from './file-upload.service.js';
import { FileUploadController } from './file-upload.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';
import { MulterModule } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { File } from './entities/file.entity.js';

@Module({
  imports:[TypeOrmModule.forFeature([File]), CloudinaryModule, MulterModule.register({
    storage: memoryStorage()
  })],
  controllers: [FileUploadController],
  providers: [FileUploadService],
})
export class FileUploadModule {}
