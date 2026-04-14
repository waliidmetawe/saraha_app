import { createClient } from "redis";
import { REDIS_URL } from "../config/env.config.js";
 export const redisclient = createClient({
    url:REDIS_URL
})
export async function redisconnect(){
   await redisclient.connect().then(()=>{
    console.log("rdis DB connected successfuly")
   }).catch((err)=>{
    console.log("fail to connect DB")
   })
}