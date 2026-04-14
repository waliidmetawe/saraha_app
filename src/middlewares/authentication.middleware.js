import { BadRequestException, verifyToken } from "../common/index.js"
import { userRepo } from "../DB/index.js"
import { NotFoudException } from "../common/index.js"
import { SYS_MESSAGE } from "../common/index.js"
import { tokenRepsitory } from "../DB/model/token/token.repostor.js"
import { redisclient } from "../DB/redis.connection.js"
           export const IsAuthentication=async(req,res,next)=>{
           // get token from req.Headers
           const {authorization}= req.headers
           //check token
           const payload= verifyToken(
           authorization,
           "ufgvhnmyjuloursrerwreq34werdtkfuijkljolk")
          
           // get profile 
           const user =await userRepo.getone({_id:payload.sub})
           if(!user) throw new NotFoudException(SYS_MESSAGE.user.notfound)

           //check credential updated At
           console.log({credentialsupdatedAt:new Date(user.credentialsupdatedAt).getTime()},{tokenexp:payload.iat})
           if(new Date(user.credentialsupdatedAt).getTime()>payload.iat*1000)
            throw new BadRequestException("invalid credentail")
           //check token save into DB 
           const tokenExsit = await redisclient.get(`pl_${payload.jti}`)
           if(tokenExsit)throw new BadRequestException("Revoked token")

           //inject data(payload) in req
            req.payload=payload;
            //inject data(user) in req
           req.user=user
           next()
          }