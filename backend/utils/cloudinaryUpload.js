
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "farmrescue",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};


export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return;

  return await cloudinary.uploader.destroy(publicId);
};


export default uploadToCloudinary;
