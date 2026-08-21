import express from 'express'
import joi from 'joi'
import { userSignup, userLogin } from '../controllers/usercontrollers.js';
import validator from 'express-joi-validation'

const router = express.Router();
const valid = validator.createValidator({});

const SignupSchema = joi.object({
    username: joi.string().required(),
    email: joi.string().required(),
    password: joi.string().min(8).max(15).required()
});

const LoginSchema = joi.object({
    email: joi.string().required(),
    password: joi.string().required()
});

router.route('/signup').post(
    valid.body(SignupSchema),
    userSignup
);

router.route('/login').post(
    valid.body(LoginSchema),
    userLogin
);

export default router;