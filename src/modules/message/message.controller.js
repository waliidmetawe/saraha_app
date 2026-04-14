import { Router } from "express";
import { getALLMessage, getSpecificMessage, SendMessage } from "./message.service.js";
import { SYS_MESSAGE } from "../../common/index.js";
import { FileUploads } from "../../common/utils/multer.utils.js";
import { IsAuthentication } from "../../middlewares/authentication.middleware.js";
const router=Router();
//create Message
router.post(
    '/:receiverId/anonymous',
    FileUploads().array('attachments'),
    async (req,res,next)=>{
     const {content}=req.body
    const {receiverId}=req.params
    const files=req.files
  const createdmessage= await SendMessage(content,files,receiverId)
  return res.status(201).json({message:SYS_MESSAGE.Message.created,success:true,data:{createdmessage}})
})
router.post(
    '/:receiverId/public',
    IsAuthentication,
    FileUploads().array('attachments'),
    async (req,res,next)=>{
     const {content}=req.body
    const {receiverId}=req.params
    const files=req.files
  const createdmessage= await SendMessage(content,files,receiverId,req.user._id)
  return res.status(201).json({message:SYS_MESSAGE.Message.created,success:true,data:{createdmessage}})
})
router.get(
  '/:id',
  IsAuthentication,
  async (req,res,next)=>{
  const {id}=req.params
const message= await getSpecificMessage(id,req.user._id)
return res
.status(200)
.json({
  message:"get spicifc message successfuly",
  success:true,
  data:{message}
})
})
router.get(
  '/',
  IsAuthentication,
  async (req,res,next)=>{
  
const messages= await getALLMessage (req.user._id)
return res
.status(200)
.json({
  message:"get All messages successfuly",
  success:true,
  data:{messages}
})
})



export default router;