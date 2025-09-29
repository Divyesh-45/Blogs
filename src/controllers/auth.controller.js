const bcrypt = require('bcrypt');
const jwToken = require('jsonwebtoken');
const configDtl = require('../../config/config');
const { catchBlock } = require('../utils/utils.helper');
const userModel = require('../models/users.model');
const Response = require('../utils/response');
const response = new Response.init();

const Register = async (req, res) => {
  try {
    const { name, password } = req.body;

    let { email } = req.body;
    email = email?.toLowerCase();

    // check email already exist
    const createdUser = await userModel.findOne({ email });
    if (createdUser) {
      return response.sendFail(res, 'This email is already in use.');
    }
    let hashPassword = null;
    // password hash
    try {
      hashPassword = await bcrypt.hash(password, parseInt(configDtl?.saltRounds));
    } catch (error) {
      return response.sendFail(res, 'bcrypt err :' + error?.message);
    }
    const data = {
      name,
      email,
      password: hashPassword,
    };
    const user = new userModel(data);
    await user.save();

    const userData = user.toObject();
    delete userData.password;

    return response.send(res, 'User registered successfully', { user: userData });
  } catch (error) {
    return catchBlock(res, error);
  }
};
module.exports.Register = Register;

const Login = async (req, res) => {
  try {
    let { email } = req.body;
    email = email?.toLowerCase();
    const { password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) {
      return response.sendFail(res, 'Account with this email not found');
    }
    // compare password
    let passwordCompare = null;
    try {
      passwordCompare = await bcrypt.compare(password, user?.password);
    } catch (error) {
      return response.sendFail(res, 'bcrypt err :' + error?.message);
    }
    if (!passwordCompare) {
      return response.sendFail(res, 'Incorrect password');
    }
    user = await userModel.getUserById(user?._id);
    // generate jwt token
    const token = jwToken.sign({ id: user?._id }, configDtl?.jwt?.encryption);

    return response.send(res, 'User logged in successfully', { user, token });
  } catch (error) {
    return catchBlock(res, error);
  }
};
module.exports.Login = Login;
