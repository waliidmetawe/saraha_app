import { BadRequestException, SYS_GENDER, SYS_ROLE } from "../common/index.js";
import Joi from "joi";
export const isValid = (Schema)=>{
    return (req,res,next)=>{
     // validation lyer
       const validationResult= Schema.validate(req.body,{abortEarly:false})
       if(validationResult.error){
        let errMessage=validationResult.error.details.map((err)=>{
            return {message:err.message,path:err.path[0]}
        });
        throw new BadRequestException("validation failed",errMessage)
        
    }
  next();
}
}
     export const genralFildes={
     username:Joi.string()
     .max(20)
     .min(3)
     .trim()
     .messages({
     "any.required":"userName must be Required",
     "string.min":"min length must be more than 5",
     "string.base":"userName must be String"
        }).required(),
     email:Joi.string()

     .pattern(/^\w{1,50}@(gmail|yahoo|icloud){1}(.com|.eg|.edu|.su){1,3}/)
     .messages({
        "string.pattern.base":"email must be required patterns"
     }),
      phoneNumber:Joi.string()
        .pattern(/^(00201|\+201|01)[0125]{1}[0-9]{8}$/)
        .messages({
     "string.pattern.base":"phoneNumber must be rquired patterns"
        }),
      password:Joi.string()
        .pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)
        .messages({
        "string.pattern.base":"password must be has 8 character and Uppercase and lowercase and special character"
    
        }).required(),
      repassword:Joi.string().valid(Joi.ref("password"))
        .messages({
      "any.only":"repassword muust be matches password"
        }).required(),
      gender:Joi.number()
        .valid(...Object.values(SYS_GENDER)).default(SYS_GENDER.male),
      role:Joi.number()
        .valid(...Object.values(SYS_ROLE)).default(SYS_ROLE.user),
        }