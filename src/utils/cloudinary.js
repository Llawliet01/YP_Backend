import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// console.log("Cloudinary Config:", {
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (filePath) => {
  if (!filePath) {
    throw new Error("File path is required");
  }
  try {
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    // console.log("Cloudinary Response:", response);
    return response;
  } catch (error) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    // console.log("Cloudinary Error:", error);

    throw error;
    console.log(error);
  }
};

export { uploadImage };
