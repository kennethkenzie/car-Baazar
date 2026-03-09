import { v2 as cloudinary } from 'cloudinary';

type UploadedFile = {
  originalname: string;
  buffer: Buffer;
  mimetype?: string;
};

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (file: UploadedFile): Promise<string> => {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    throw new Error('Cloudinary credentials are missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET.');
  }

  const mime = file.mimetype || 'application/octet-stream';
  const dataUri = `data:${mime};base64,${file.buffer.toString('base64')}`;
  const result = await cloudinary.uploader.upload(dataUri, {
    folder: process.env.CLOUDINARY_FOLDER || 'marketplace/vehicles',
    resource_type: 'image',
    use_filename: true,
    unique_filename: true,
    ...(process.env.CLOUDINARY_UPLOAD_PRESET ? { upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET } : {}),
  });

  return result.secure_url;
};
