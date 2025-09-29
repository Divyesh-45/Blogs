const Joi = require('joi');

module.exports.register = Joi.object({
  name: Joi.string().required().trim().label('Name'),
  email: Joi.string().email().required().trim().label('Email Address'),
  password: Joi.string().required().trim().label('Password'),
});

module.exports.login = Joi.object({
  email: Joi.string().email().required().trim().label('Email Address'),
  password: Joi.string().required().trim().label('Password'),
});
