import { model, Schema } from "mongoose";
import { SYS_GENDER, SYS_ROLE } from "../../../common/index.js";




const schema = new Schema({
    username:{
    type:String,
    required:true,
    uppercase:true},
  
    email: {
    type: String,
    required: function() {
        if (this.phoneNumber) return false  
        return true
    },
    trim: true,
    lowercase: true
},
    gender:{
        type:Number,
        enum:Object.values(SYS_GENDER),
        default:SYS_GENDER.male

    },
    role:{
        type:Number,
        enum:Object.values(SYS_ROLE),
        default:SYS_ROLE.user
    },
    phoneNumber:{
        type:String,
        required:function (){
            if(this.email) return false
            return true;

        }
    },
    provider:{
        type:String,
        enum:["google","system"],
        default:"system"
    },
    password:{
    type:String,
    required:function(){
        if(this.provider=="google") return false
        return true
    },
},
profilePic:{
    type:String,
    required:false
},
credentialsupdatedAt:{
    type:Date,
    default:Date.now()
},
isEmailVerifyed:{
    type:Boolean,
    default:true
}
},{
    timestamps:true,
    //strict:false
});
export const User =model("User",schema)
