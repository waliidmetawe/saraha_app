
// import multer, { diskStorage } from "multer"
// import fs from "node:fs";
// import { BadRequestException } from "./error.utils.js";
// export const FileUploads=(
//      AllowedTypes=["image/png","image/jpeg","image/jpg","image/gif"])=>
//         {
//    return multer({
//     fileFilter:(req,file,cb)=>{
        
//         if(!AllowedTypes.includes(file.mimetype))
//         return cb(new BadRequestException("invaild file format"),false)
//     cb(null,true)
    
//     },
//           storage:diskStorage({          // diskstorge - hardstorge
//             destination:(req,file,cb)=>{
//                 const userId = req.user?._id;
//               const receiverId = req.params?.receiverId;
//                         const folder=req.user?
//                    `uploads/${req.user._id}`
//                    :`uploads/${req.params.receiverId}/message`
//                 if(!fs.existsSync(folder)){
//                     fs.mkdirSync(folder,{ recursive: true })
//                 }
//                 cb(null,folder)
            
//             },  //string  / function
//             filename:(req,file,cb)=>{  
//                 console.log({"faile before FileValidition":file})  
//                 cb(null,Date.now()+Math.random()+"__"+file.originalname)                 //function

//             },
//             //  limits: { fileSize: 500000 },
//         })
        
//     }
// )}
   
import multer, { diskStorage } from "multer";
import fs from "node:fs";
import { BadRequestException } from "./error.utils.js";

export const FileUploads = (
  AllowedTypes = [
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/gif",
    "image/webp"
  ]
) => {
  return multer({
    fileFilter: (req, file, cb) => {
      if (!AllowedTypes.includes(file.mimetype)) {
        return cb(new BadRequestException("invalid file format"), false);
      }
      cb(null, true);
    },

    storage: diskStorage({
      destination: (req, file, cb) => {
        const userId = req.user?._id;
        const receiverId = req.params?.receiverId;

        const folder = userId
          ? `uploads/users/${userId}`
          : receiverId
          ? `uploads/messages/${receiverId}`
          : `uploads/general`;

        fs.mkdirSync(folder, { recursive: true });

        cb(null, folder);
      },

      filename: (req, file, cb) => {
        cb(
          null,
          Date.now() +
            "_" +
            Math.random().toString(36).substring(7) +
            "__" +
            file.originalname
        );
      }
    })
  });
};