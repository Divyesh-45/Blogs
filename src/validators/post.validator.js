const Joi = require('joi');
const { objectIdOptional, objectIdRequired, page, limit, search } = require("./common.validator");

module.exports.create = Joi.object({
    userId: objectIdOptional,
    title: Joi.string().required().trim().label('title'),
    content:Joi.string().required().trim().label("content"),
    media: Joi.string().optional().label('media')
});

module.exports.like = Joi.object({
    userId: objectIdOptional,
    id: objectIdRequired
});

module.exports.update = Joi.object({
    userId: objectIdOptional,
    id: objectIdRequired,
    title: Joi.string().optional().trim().label('title'),
    content: Joi.string().optional().trim().label("content"),
    media: Joi.string().optional().label('media')
});

module.exports.single = Joi.object({
    postId: objectIdRequired,
});

module.exports.list = Joi.object({
    page: page,
    limit: limit,
    search: search
});
