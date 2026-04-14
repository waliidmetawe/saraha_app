import Joi from "joi"
import { genralFildes } from "../../middlewares/validate.middleware.js"
export const signupSchema=Joi.object({
    username:genralFildes.username,
    email:genralFildes.email,
    phoneNumber:genralFildes.phoneNumber,
    role:genralFildes.role,
    gender:genralFildes.gender,
    password:genralFildes.password,
    repassword:genralFildes.repassword
})
.or("email","phoneNumber")
.required()
export const loginSchema=Joi.object({
    email:genralFildes.email,
    password:genralFildes.password
})