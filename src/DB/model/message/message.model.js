
import { model,Schema, SchemaTypes } from "mongoose";
const schema=new Schema({
    content:{
        type:String,
        minlength:5,
        maxlength:1000,
        required:function(){
            if(this.attachments.length==0)return true
            return false;
        }
    },
    attachments:{
        type:[String]
    },
    receiver:{
        type:SchemaTypes.ObjectId,
        required:true,
        ref:"User"
    },
    sender:{
        type:SchemaTypes.ObjectId,
        ref:"user"
    }
})
export const Message=model("Message",schema)