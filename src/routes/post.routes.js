const express = require('express');
const router = express.Router();

const requestValidator = require('../middlewares/requestValidator.middleware');
const userVerification = require('../middlewares/userVerification.middleware');
const { uploadFile } = require('../middlewares/uploadFile.middleware');
const validator = require('../validators/post.validator');
const { create, like, update, single, removePost, list } = require('../controllers/posts.controller');

router.post(
  '/create',
  userVerification,
  uploadFile([{ name: 'media', maxCount: 1 }]),
  requestValidator(validator?.create),
  create,
);
router.patch(
  '/update/:id',
  userVerification,
  uploadFile([{ name: 'media', maxCount: 1 }]),
  requestValidator(validator?.update),
  update,
);
router.get('/single/:postId', userVerification, requestValidator(validator?.single), single);
router.delete('/remove/:postId', userVerification, requestValidator(validator?.single), removePost);
router.get('/list', userVerification, requestValidator(validator?.list), list);
router.get('/like/:id', userVerification, requestValidator(validator?.like), like);

module.exports = router;
