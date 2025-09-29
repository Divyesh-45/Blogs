const Joi = require('joi');
const { objectIdOptional, objectIdRequired, page, limit, search } = require("./common.validator");

module.exports.add = Joi.object({
    userId: objectIdOptional,
    postId: objectIdRequired,
    comment:Joi.string().required().label("comment")
});

module.exports.editComment = Joi.object({
    userId: objectIdOptional,
    commentId: objectIdRequired,
    comment:Joi.string().required().label("Comment")
});

module.exports.removeItem = Joi.object({
    userId: objectIdOptional,
    commentId: objectIdRequired,
})
module.exports.single = Joi.object({
    commentId: objectIdRequired,
});

module.exports.list = Joi.object({
    postId: objectIdRequired,
    page: page,
    limit: limit,
    search: search
});

module.exports.addReplay = Joi.object({
    userId: objectIdOptional,
    commentId: objectIdRequired,
    replayComment: Joi.string().required().label("Replay Comment")
});

module.exports.editReplay = Joi.object({
    userId: objectIdOptional,
    commentId: objectIdRequired,
    replyId:objectIdRequired,
    replayComment: Joi.string().required().label("Replay Comment")
});

module.exports.deleteReplay = Joi.object({
    userId: objectIdOptional,
    commentId: objectIdRequired,
    replyId: objectIdRequired,
});

