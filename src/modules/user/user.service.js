import { profile } from 'node:console'
import { NotFoudException, SYS_MESSAGE } from '../../common/index.js'
import {userRepo} from '../../DB/index.js'
import fs from 'node:fs'
// check user exsit
export const CheckUserExsits =async (filter)=>{
  
  return await userRepo.getone(filter) //{} || null
}
// create user 
export const CreateUser = async(UserData)=>{
  return await userRepo.create(UserData) // {} || null
}
// get profile
export const getProfile =async(filter)=>{
  return await userRepo.getone(filter)
}
export const UploadProfilpic = async (user, file) => {
  const Updateduser = await userRepo.update({ _id: user._id }, { profilePic: file.path });
  if (!Updateduser) {
    throw new NotFoudException(SYS_MESSAGE.user.notfound);
  }
  if (user.profilePic && fs.existsSync(user.profilePic)) {
    fs.unlinkSync(user.profilePic);
  }
  return Updateduser;
};