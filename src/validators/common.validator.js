const Joi = require('joi');

module.exports.objectId = Joi.string()
    .pattern(new RegExp(/^[0-9a-fA-F]{24}$/))
    .label('ID')
    .messages({
        'string.pattern.base': 'Invalid {{#label}}',
    });

module.exports.objectIdRequired = Joi.string()
    .pattern(new RegExp(/^[0-9a-fA-F]{24}$/))
    .required()
    .label('ID')
    .messages({
        'any.required': '{{#label}} is required',
        'string.pattern.base': 'Invalid {{#label}}',
    });

module.exports.objectIdOptional = Joi.string()
    .pattern(new RegExp(/^[0-9a-fA-F]{24}$/))
    .optional()
    .allow('', null)
    .default('')
    .label('ID')
    .messages({
        'string.pattern.base': 'Invalid {{#label}}',
    });

module.exports.page = Joi.number().integer().min(1).optional().default(1).description('Page').label('Page');

module.exports.limit = Joi.number().integer().min(1).optional().default(10).description('Limit').label('Limit');

module.exports.search = Joi.string().optional().trim().label("Search");