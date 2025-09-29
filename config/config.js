const dotenv = require('dotenv');
dotenv.config();

const CONFIG = {};
CONFIG.app_mode = process.env.APP_MODE || 'development';
CONFIG.port = process.env.PORT || 3000;
CONFIG.appName = process.env.APP_NAME || 'Blog';
CONFIG.jwtSecret = process.env.JWT_SECRET;
CONFIG.openApiKey = process.env.OPENAI_API_KEY;
CONFIG.openAssistantId = process.env.OPENAI_ASSISTANT_ID || 'asst_nCf1rm70bZTFoYjIrrhQaK0l';

CONFIG.dbUri = process.env.DB_URI || 'mongodb://localhost:27017/blog';

CONFIG.saltRounds = process.env.BCRYPT_SALT_ROUNDS || 10;

CONFIG.jwt = {
  encryption: process.env.JWT_ENCRYPTION || 'KjYzMQvsYEdjtiacpo',
  expiration: process.env.JWT_EXPIRATION || '1d',
};

CONFIG.restHeaderAuthKey = process.env.REST_HEADER_AUTH_KEY || 'authorization';

CONFIG.fileUrl = process.env.BUCKET_URL || 'http://localhost:3000/';

module.exports = CONFIG;
