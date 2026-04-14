
import { NotFoudException, SYS_MESSAGE } from "../../common/index.js"
import { messageREpostory } from "../../DB/model/message/message.repostory.js"

export const SendMessage=async (
    content,
    files,
    receiverId,
    senderId=undefined
)=>{
    let paths=[]
    if(files){
       paths=files.map((file)=>{
        return file.path
       })

    }
  
   const createdmessage= await messageREpostory.create({
   content: content,
    receiver:receiverId,
     attachments:paths,
     sender:senderId
})
   return createdmessage;
}
export const getSpecificMessage = async (id,userId) => {
  const message = await messageREpostory.getone(
    { _id: id,
      $or:[{receiver:userId},
         {sender:userId}
      ]
     },
    {},
    {
      populate: [{ 
         path: "receiver",
         select:"username"
       },
      {
          path: "sender",
         select:"username"
      }]
    }
  );

  if (!message) {
    throw new NotFoudException(SYS_MESSAGE.Message.notfound);
  }

  return message;
};
export const getALLMessage = async (userId) => {
  const messages = await messageREpostory.getall(
    { 
      $or:[{receiver:userId},
         {sender:userId}
      ]
     },
    {},
    {
      populate: [{ 
         path: "receiver",
         select:"username"
       },
      {
          path: "sender",
         select:"username"
      }],
        sort: { createdAt: -1 }
    }
  );

  if (!messages.length) {
    throw new NotFoudException("empty you don't have any message");
  }

  return messages;
};