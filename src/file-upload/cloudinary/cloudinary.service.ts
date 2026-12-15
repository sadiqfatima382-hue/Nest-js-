import { Inject, Injectable } from "@nestjs/common";
import { UploadApiResponse } from "cloudinary";
import { resolve } from "path";

@Injectable()
export class CloudinaryService{
    constructor(
        @Inject('CLOUDINARY')
        private readonly cloudinary : any
    ) {}

    uploadFile(file: Express.Multer.File): Promise<UploadApiResponse>{
        return new Promise<UploadApiResponse>((resolve,reject)=>{
            const uploadStream = this.cloudinary.uploader.upload_stream({
                folder: 'nest-js',
                resource_type: 'auto'
            })
        })
    }

    async deleteFile(publicId: string): Promise<any>{
        return this.cloudinary.uploader.destroy(publicId)
    }
}