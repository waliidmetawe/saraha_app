import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
export function signToken(payload,Secret,options){
    payload.jti=crypto.randomBytes(12).toString("hex")

    return jwt.sign(payload,Secret,options)
}
export function verifyToken(
    token,
    secret= "ufgvhnmyjuloursrerwreq34werdtkfuijkljolk"){
  return jwt.verify(token,secret)
}
export function generateToken(payload){

     const accessToken = signToken(
       payload,
        "ufgvhnmyjuloursrerwreq34werdtkfuijkljolk",
    {
        expiresIn:"1d"
    })
    const refrehToken=signToken(
       payload,
        "ankreoi9oweaewrfWOEPKFL;DkwopeffffewE",
        {expiresIn:"1y"}
    
    )
    return {accessToken,refrehToken}
}