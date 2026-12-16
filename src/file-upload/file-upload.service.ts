// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { File } from './entities/file.entity.js';
// import { CloudinaryService } from './cloudinary/cloudinary.service.js';
// import { User } from '../auth/entities/auth.entity.js';
// @Injectable()
// export class FileUploadService {
//     constructor(
//         @InjectRepository(File)
//         private readonly fileRepository: Repository<File>,
//         private readonly cloudinaryService: CloudinaryService
//     ) { }

//     async uploadFile(file: Express.Multer.File, description: string | undefined, user: User)
//         : Promise<File> {
//         const cloudinaryResponse = await this.cloudinaryService.uploadFile(file);

//         const newlyCreatedFile = this.fileRepository.create({
//             originalName: file.originalname,
//             mimeType: file.mimetype,
//             size: file.size,
//             publicId: cloudinaryResponse?.public_id,
//             url: cloudinaryResponse?.secure_url,
//             description,
//             uploader: user
//         })
//         return this.fileRepository.save(newlyCreatedFile)
//     }

//     async findAll(): Promise<File[]> {
//         return this.fileRepository.find({
//             relations: { uploader: true },
//             order: { createdAt: 'DESC' }
//         })
//     }

//     async remove(id: string): Promise<void> {
//         const fileToBeDeleted = await this.fileRepository.findOne({
//             where: { id }
//         })

//         if (!fileToBeDeleted) {
//             throw new NotFoundException(`File with ID ${id} not found!`)
//         }
//         await this.cloudinaryService.deleteFile(fileToBeDeleted.publicId);

//         await this.fileRepository.remove(fileToBeDeleted);
//     }
// }



import {
    Injectable,
    NotFoundException,
    InternalServerErrorException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { File } from './entities/file.entity.js';
import { CloudinaryService } from './cloudinary/cloudinary.service.js';
import { User } from '../auth/entities/auth.entity.js';

@Injectable()
export class FileUploadService {

    constructor(
        @InjectRepository(File)
        private readonly fileRepository: Repository<File>,

        private readonly cloudinaryService: CloudinaryService
    ) {}

    async uploadFile(
        file: Express.Multer.File,
        description: string | undefined,
        user: User
    ): Promise<File> {

        // 1. Upload image to Cloudinary
        const cloudinaryResponse =
            await this.cloudinaryService.uploadFile(file);

        try {

            // 2. Create database entity
            const newlyCreatedFile = this.fileRepository.create({
                originalName: file.originalname,
                mimeType: file.mimetype,
                size: file.size,
                publicId: cloudinaryResponse.public_id,
                url: cloudinaryResponse.secure_url,
                description,
                uploader: user
            });

            // 3. Save entity in PostgreSQL
            return await this.fileRepository.save(newlyCreatedFile);

        } catch (error) {

            // 4. Database failed: remove orphaned Cloudinary image
            await this.cloudinaryService.deleteFile(
                cloudinaryResponse.public_id
            );

            throw error;
        }
    }

    async findAll(): Promise<File[]> {

        return this.fileRepository.find({
            relations: { uploader: true },
            order: { createdAt: 'DESC' }
        });
    }

    async remove(id: string): Promise<void> {

        const fileToBeDeleted = await this.fileRepository.findOne({
            where: { id }
        });

        if (!fileToBeDeleted) {
            throw new NotFoundException(
                `File with ID ${id} not found!`
            );
        }

        // Delete from Cloudinary
        await this.cloudinaryService.deleteFile(
            fileToBeDeleted.publicId
        );

        // Delete from PostgreSQL
        await this.fileRepository.remove(fileToBeDeleted);
    }
}
