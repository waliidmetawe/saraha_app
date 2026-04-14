import express from 'express';
import { connectDB } from './DB/connection.js';
import { authRouter,messageRouter,userRouter } from "./modules/index.js"
import { decryption, encryption } from './common/utils/encryption.utils.js';
import { redisconnect } from './DB/redis.connection.js';

const app =express();
const port = 3000;
connectDB()
redisconnect()
// parsing data from req.body
app.use(express.json())
app.use("/uploads",express.static("uploads"))
//routing
app.use("/auth",authRouter)
app.use('/user',userRouter)
app.use('/message',messageRouter)

// golbal fun to catch error
app.use((error,req,res,next)=>{
   
    return res
    .status(error.cause||500)
    .json(
     {
        message:error.message,
        details: error.details?.length ? error.details : undefined,
        stack:error.stack,
        success:false
    })
    

})
app.listen(port,()=>{
    console.log("application is running on port",port)
})