const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

// Upload image to cloudinary from buffer
exports.uploadToCloudinary = (fileBuffer, folder = 'products') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `binghulam/${folder}`,
        resource_type: 'auto',
        transformation: [
          { width: 1000, height: 1000, crop: 'limit' },
          { quality: 'auto' }
        ]
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            url: result.secure_url,
            public_id: result.public_id
          });
        }
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

// Upload multiple images
exports.uploadMultipleToCloudinary = async (files, folder = 'products') => {
  const uploadPromises = files.map(file => 
    exports.uploadToCloudinary(file.buffer, folder)
  );
  
  return await Promise.all(uploadPromises);
};

// Delete image from cloudinary
exports.deleteFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
    console.log('✅ Image deleted from Cloudinary');
  } catch (error) {
    console.error('❌ Error deleting image:', error);
    throw error;
  }
};

// Delete multiple images
exports.deleteMultipleFromCloudinary = async (publicIds) => {
  try {
    await cloudinary.api.delete_resources(publicIds);
    console.log('✅ Images deleted from Cloudinary');
  } catch (error) {
    console.error('❌ Error deleting images:', error);
    throw error;
  }
};