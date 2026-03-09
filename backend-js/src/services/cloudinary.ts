import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (file: { buffer: Buffer; mimetype?: string }, folder: string = 'marketplace/misc'): Promise<string> => {
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary credentials are missing.');
    }

    const mime = file.mimetype || 'image/jpeg';
    const dataUri = `data:${mime};base64,${file.buffer.toString('base64')}`;

    const result = await cloudinary.uploader.upload(dataUri, {
        folder,
        resource_type: 'image',
        ...(process.env.CLOUDINARY_UPLOAD_PRESET ? { upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET } : {}),
    });

    return result.secure_url;
};

export const deleteImageByUrl = async (url: string): Promise<void> => {
    try {
        // Extract public_id from URL: .../upload/v12345/folder/name.jpg -> folder/name
        const parts = url.split('/');
        const lastPart = parts[parts.length - 1];
        const folderPart = parts[parts.length - 2];
        const publicId = `${folderPart}/${lastPart.split('.')[0]}`;

        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.error('Failed to delete image from Cloudinary:', error);
    }
};
