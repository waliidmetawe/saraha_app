import { OAuth2Client } from "google-auth-library";
import { 
  BadRequestException,
    compare,
    ConfilctException,
     encryption,
      generateToken,
      hash,
       sendmail,
       SYS_MESSAGE, 
       SYS_ROLE
     } from "../../common/index.js"
import { userRepo } from "../../DB/index.js";
import { otpRepsitory } from "../../DB/model/otp/otp.repostory.js";
import { tokenRepsitory } from "../../DB/model/token/token.repostor.js";
import { CheckUserExsits, CreateUser } from "../user/user.service.js"
import { redisclient } from "../../DB/redis.connection.js";


// send otp 
export const SendOtp=async(body)=>{
  const{email}=body;   
 const otpdoc =await redisclient.exists(`${email}:otp`)
 if(otpdoc)throw new BadRequestException("can not send otp beasue otp still valid")
  //create opt
  const otp=Math.floor(100000+Math.random()*900000)
  redisclient.set(`${email}:otp`,otp,{EX:5*60})

   // send by email into user
         await sendmail(
          {
            to:email,
            subject:"verfiy your otp",
            html:`<p>your otp to verify your account${otp}</p>`}
          )
 }
// signup
export const Signup =async(body)=>{
      // get data from body
        body.role = SYS_ROLE.user
        // hash password
        body.password = await hash(body.password)

    
         //destructurin email // phoneNumber from body 
        const {email,phoneNumber}=body
        // call service from ./user.service and put filter 
       const userExsit =await CheckUserExsits({
        $or:[ 
            {
                email:{$eq:email,$exists:true,$ne:null}},
              { phoneNumber:{$eq:phoneNumber,$exists:true,$ne:null} }
        ]})
        // fail case 
        if(userExsit) throw new ConfilctException(SYS_MESSAGE.user.alreadyExsit)
            if(body.phoneNumber)
            body.phoneNumber =encryption (phoneNumber)
           await SendOtp({email})
          // run start` create user
          //  const createdUser=await CreateUser(body)
          //  return createdUser;
          await redisclient.set(email,JSON.stringify(body),{EX:2*24*60*60})
}

// login 
export const login=async(body)=>{
   // validation lyer
     
      //check user exsit or not 
      const {email,password}=body||{}
      // call checkUser service from ./user service and put filter
     const userExsit = await CheckUserExsits({
      email:{$eq:email,$exists:true,$ne:null}
     })
        // if condition to check email
   if(!userExsit) throw new BadRequestException("invaild credentials")
     // check password by bcrypt/compare 
       const match = await compare(password,userExsit?.password||"sfefdder")

    
      // if condition to check passwor
    if(!match)throw new BadRequestException("invaild credentials")
      // don't send password in res
      userExsit.password=undefined
      // create token
   const {accessToken,refrehToken}=generateToken({sub:userExsit._id,role:userExsit.role})
   return {accessToken,refrehToken}
  
}
export const VerifyAccount=async(body)=>{
const {otp,email}=body;
       const otpdoc= await redisclient.get(`${email}:otp`)
if(!otpdoc)throw new BadRequestException("expired otp")
  
  
    if(otp != otpdoc){
    throw new BadRequestException("invaild otp")
  }
  
  let data =await redisclient.get(email)

  await userRepo.create(JSON.parse(data))
  await redisclient.del(email)
  await redisclient.del(`${email}:otp`)
  return true;
}
export const logOutFromAllDevices=async(user)=>{
 await userRepo.update({_id:user._id},{credentialsupdatedAt:Date.now()})
return true;
}
export const logout=async(tokenpayload,user)=>{
//
const expiresIn = tokenpayload.exp - Math.floor(Date.now() / 1000);
 await redisclient.set(`pl_${tokenpayload.jti}`,tokenpayload.jti,{EX:expiresIn})
}
async function googleVerifyToken(){
  const client = new OAuth2Client(
    "1048138303144-cn7o7lh2c2jqul8h20hu5fck5ol2gkj9.apps.googleusercontent.com")
   const ticket=  await client.verifyIdToken({idToken })
  return ticket.getPayload()
}

export const Signupwithgooogle=async(idToken)=>{
  // verify token google  >> if false >>throw err
  const pyload=await googleVerifyToken(idToken)
  if(pyload.email_verified==false){
    throw new BadRequestException("refused token from Google")
  }
  //if done >>check user(new||not)
  const user =await userRepo.getone({email:pyload.email})
  //if new >> create user ->create[accessToken-refreshToken]
  if(!user){
  const createduser= await userRepo.create({
      email:pyload.email,
      profilePic:pyload.picture,
      username:pyload.name,
      isEmailVerifiyed:true,
      provider:"google"
    })
     return generateToken({
      sub:createduser._id,
      role:createduser.role,
      provider:createduser.provider

    })
  }
  //if not new>> create[accessToken-refreshToken]
 return generateToken({
    sub:user._id,
    role:user.role,
    provider:user.provider
  })

}


