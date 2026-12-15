import { BadRequestException, Body, Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileUploadService } from './file-upload.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadFileDto } from './dto/upload-file.dto.js';
import { CurrentUser } from '../auth/decorators/user.decorators.js';
import { User } from '../auth/entities/auth.entity.js';

@Controller('file-upload')
export class FileUploadController {
  constructor(private readonly fileUploadService: FileUploadService) { }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadFileDto: uploadFileDto,
    @CurrentUser() user: User
  ): Promise<any> {
    if (!file) {
      throw new BadRequestException('File is Required')
    }
    return this.fileUploadService.uploadFile(file, uploadFileDto.description, user)
  }
}
