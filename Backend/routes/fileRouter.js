
const express = require('express');

const fileRouter = express.Router();

const {
    uploadLocal,
    uploadCloud,
    uploadAWS
} = require('../middleware/uploadMiddleware');

const {
    diskUpload,
    cloudinaryUpload,
    awsUpload
} = require('../controllers/fileController');

fileRouter.post('/local', uploadLocal.single('file'), diskUpload);

fileRouter.post('/cloud', uploadCloud.single('file'), cloudinaryUpload);

fileRouter.post('/aws', uploadAWS.single('file'), awsUpload);

module.exports = fileRouter;
