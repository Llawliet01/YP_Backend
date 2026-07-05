import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (filePath) => {
  try {
    if(!filePath) {
      throw new Error("File path is required");
    }
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type:'auto'
    });
    return response;
  } catch (error) {
    fs.unlinkSync(filePath);
    console.log(error);
  }
};

export { uploadImage };