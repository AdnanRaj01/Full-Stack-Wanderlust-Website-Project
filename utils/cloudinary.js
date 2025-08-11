// utils/cloudinary.js
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
require("dotenv").config(); // ✅ load environment variables

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME, // e.g., "my-cloud"
  api_key: process.env.CLOUD_API_KEY,           // e.g., "123456789"
  api_secret: process.env.CLOUD_API_SECRET,     // e.g., "my-secret"
});

// ✅ Create storage engine for multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderlust_DEV",                    // Cloudinary folder
    allowed_formats: ["jpeg", "png", "jpg"],     // ✅ Use `allowed_formats` (snake_case)
  },
});

// ✅ Export cloudinary and storage
module.exports = {
  cloudinary,
  storage,
};
