const express = require('express');
const router = express.Router();

const requestValidator = require('../middlewares/requestValidator.middleware');
const userVerification = require('../middlewares/userVerification.middleware');
const validate = require('../validators/comment.validator');
const {
  addItem,
  addReply,
  editItem,
  list,
  removeItem,
  single,
  editReplayItem,
  removeReplayItem,
} = require('../controllers/comments.controller');

router.post('/add/:postId', userVerification, requestValidator(validate?.add), addItem);
router.patch('/edit/:commentId', userVerification, requestValidator(validate?.editComment), editItem);
router.get('/list', userVerification, requestValidator(validate?.list), list);
router.delete('/remove/:commentId', userVerification, requestValidator(validate?.removeItem), removeItem);
router.get('/single/:commentId', userVerification, requestValidator(validate?.single), single);

router.post('/replay/:commentId', userVerification, requestValidator(validate?.addReplay), addReply);
router.patch('/:commentId/replay/:replyId', userVerification, requestValidator(validate?.editReplay), editReplayItem);
router.delete(
  '/:commentId/replay/:replyId',
  userVerification,
  requestValidator(validate?.deleteReplay),
  removeReplayItem,
);

module.exports = router;
