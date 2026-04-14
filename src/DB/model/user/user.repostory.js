import { DBrepostory } from "../../db.repostory.js"
import { User } from "./user.model.js"
class UserRepostory extends DBrepostory {
    constructor(){
         super(User)
    }
   
}
export const userRepo = new UserRepostory()
