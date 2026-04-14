import { Router } from "express";
import { getProfile, UploadProfilpic } from "./user.service.js";
import { 
  decryption, 
  NotFoudException,
   SYS_MESSAGE, 
   verifyToken } from "../../common/index.js";
import { IsAuthentication } from "../../middlewares/authentication.middleware.js";
import { FileUploads } from "../../common/utils/multer.utils.js";
import { fileValidation } from "../../middlewares/file.validation.milddelware.js";

const router = Router();

router.get('/',IsAuthentication,async(req,res,next)=>{
   // get data from req from middelware
   const{user}=req;
    // decryption phoneNumber
  if (user.phoneNumber)
    user.phoneNumber = decryption(user.phoneNumber)
  // send respone 
 return res.status(200).json({message:"successfuly",success:true,data:{user}})
})
//upload profilePic
router.patch("/upload-profile-pic",
  IsAuthentication,
  FileUploads().single("image"),
  fileValidation,
async (req,res,next)=>{
  const Updateduser =await UploadProfilpic(req.user,req.file)
  return res.json({
    message:"uploads success",
    success:true,
    data:{Updateduser}})

})

export default router;