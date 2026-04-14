import { Router } from "express";
import { CheckUserExsits, CreateUser } from "../user/user.service.js";
import { BadRequestException,
     compare, 
     ConfilctException, 
     generateToken, 
     hash, 
     NotFoudException,
    SYS_GENDER,
    SYS_MESSAGE,
     SYS_ROLE, 
     verifyToken} from "../../common/index.js"
import { encryption } from "../../common/index.js"
import { signupSchema,loginSchema } from "./auth.validation.js";
import { isValid } from "../../middlewares/validate.middleware.js";
import { FileUploads } from "../../common/utils/multer.utils.js";
import { login, logout, logOutFromAllDevices, SendOtp, Signup, Signupwithgooogle, VerifyAccount } from "./auth.service.js";
import { IsAuthentication } from "../../middlewares/authentication.middleware.js";
const router = Router();


// signup 
router.post("/signup",
    FileUploads().none(),
    isValid(signupSchema),
    async(req,res,next)=>{
const createdUser= await Signup(req.body)
       //return success response
    return res.status(201).json({
        message:SYS_MESSAGE.user.created,
        success:true,
        data:{createdUser}})
})
// login
router.post("/login",isValid(loginSchema),async(req,res,next)=>{
  const {accessToken,refrehToken}= await login(req.body)
    //ssend login response successfuly 
 return res
 .status(200)
 .json({
    message:"login successfuly",
    success:true,
    data:{accessToken,refrehToken}})
})
router.get("/refresh-token",(req,res,next)=>{
//get token from headers
const {authorization}= req.headers
// check token and set sercet key
const payload =verifyToken(authorization,
    "ankreoi9oweaewrfWOEPKFL;DkwopeffffewE"
)
//delet many data from payload
delete payload.iat
delete payload.exp
// District data from function ->generateToken
const {accessToken,refrehToken}= generateToken(payload)
//send successfuly for refresh-token
   return res.status(200).json({message:"refresh token successfuly",success:true,data:{accessToken,refrehToken}})
})
//verify account 
router.patch('/verify-account',async(req,res,next)=>{
  await VerifyAccount(req.body)
  return res
  .status(200)
  .json({
   message:"verifiyAccount successfuly",
   success:true})
})
// send Otp
router.post("/send-Otp",async(req,res,next)=>{
   const Otp=await SendOtp(req.body)
   return res
   .status(200)
   .json({
      message:"send OTP successfuly",
      success:true})
})
//logoutfromalldevices
router.patch("/logout-from-all-devices",IsAuthentication,async(req,res,next)=>{

   await logOutFromAllDevices(req.user)
   return res
   .status(200)
   .json(
      {message:"logout from all devices",
         success:true})

})
//logout
router.post("/logout",IsAuthentication,async(req,res,next)=>{
   
   await logout(req.payload,req.user)
   return res
   .status(200)
   .json(
      {message:"logout successfuly",
         success:true})

})
//signup with Google
router.post("/signup-with-Google",async(req,res,next)=>{
   const{idToken}=req.body
  const{accessToken,refrehToken}= await Signupwithgooogle(idToken)
  return res
  .status(200)
  .json({
   message:"signup with Google successfuly",
   success:true,
   data:{accessToken,refrehToken}
})
})




export default router