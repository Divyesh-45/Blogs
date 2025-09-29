const multer = require('multer');
const fs = require('fs');
const path = require('path');
const Response = require('../utils/response');
const { catchBlock } = require("../utils/utils.helper");

const response = new Response.init();
const uploadDir = 'public/uploads/';

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
        cb(null, uniqueName);
    },
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const isValidExt = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const isValidMime = allowedTypes.test(file.mimetype);
    if (isValidExt && isValidMime) cb(null, true);
    else cb(new Error('Only JPEG, JPG, and PNG files are allowed'));
};

const uploadFile = (fields) => {
    const upload = multer({
        storage,
        limits: { fileSize: 50 * 1024 * 1024 },
        fileFilter,
    }).fields(fields);

    return (req, res, next) => {
        upload(req, res, (err) => {
            if (err) return catchBlock(res, err);

            for (const field of fields) {
                if (!req.files || !req.files[field.name]) {
                    return response.prepareSendFail(`File "${field.name}" is required`, res);
                }
            }

            next();
        });
    };
};

module.exports.uploadFile = uploadFile;
