// import { Inject, Injectable } from "@nestjs/common";
// import { UploadApiResponse } from "cloudinary";
// import { resolve } from "path";

// @Injectable()
// export class CloudinaryService{
//     constructor(
//         @Inject('CLOUDINARY')
//         private readonly cloudinary : any
//     ) {}

//     uploadFile(file: Express.Multer.File): Promise<UploadApiResponse>{
//         return new Promise<UploadApiResponse>((resolve,reject)=>{
//             const uploadStream = this.cloudinary.uploader.upload_stream({
//                 folder: 'nest-js',
//                 resource_type: 'auto'
//             })
//         })
//     }

//     async deleteFile(publicId: string): Promise<any>{
//         return this.cloudinary.uploader.destroy(publicId)
//     }
// }


import { Inject, Injectable } from "@nestjs/common";
import { UploadApiResponse } from "cloudinary";

@Injectable()
export class CloudinaryService {
    constructor(
        @Inject('CLOUDINARY')
        private readonly cloudinary: any
    ) {}

    uploadFile(file: Express.Multer.File): Promise<UploadApiResponse> {

        return new Promise<UploadApiResponse>((resolve, reject) => {

            const uploadStream = this.cloudinary.uploader.upload_stream(
                {
                    folder: 'nest-js',
                    resource_type: 'auto'
                },
                (error: Error | undefined, result: UploadApiResponse | undefined) => {

                    if (error) {
                        return reject(error);
                    }

                    if (!result) {
                        return reject(new Error('Cloudinary upload returned no result'));
                    }

                    resolve(result);
                }
            );

            uploadStream.end(file.buffer);
        });
    }

    async deleteFile(publicId: string): Promise<any> {
        return this.cloudinary.uploader.destroy(publicId);
    }
}
