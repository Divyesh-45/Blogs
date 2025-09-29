const Response = require('./response');
const response = new Response.init();
const logModel = require("../models/logs.model");
const { fileUrl } = require("../../config/config");
const fs = require('fs');
const path = require('path');
//** Error Handling */
const catchBlock = async (res, error) => {
  try {
    await logModel.addItem({
      message: error?.message || 'Unknown error',
      stack: error?.stack?.toString() || '',
      type: 'error',
    });
  } catch (logError) {
    console.error("Failed to log error:", logError);
  }
  return response.internalServerError(res, error.message || 'Something went wrong');
};
module.exports.catchBlock = catchBlock;


const deleteFile = async (filePath) => {
  try {
    if (!filePath) return;
    const normalizedPath = filePath.replace(/^\/+/, "");
    const absolutePath = path.join(__dirname, "../public", normalizedPath);

    await fs.promises.unlink(absolutePath);
    console.log("Deleted old file:", absolutePath);
  } catch (err) {
    if (err.code === "ENOENT") {
      console.warn("File not found, skipping delete:", filePath);
    } else {
      console.error("Error deleting file:", err.message);
    }
  }
};
module.exports.deleteFile = deleteFile;

const getUrl = (fileName) => {
  if (fileName) {
    return `${fileUrl}/${fileName}`;
  } 
};
module.exports.getUrl = getUrl;
