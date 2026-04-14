import { DBrepostory } from "../../db.repostory.js";
import { Message } from "./message.model.js";

class MESSAGREpostory extends DBrepostory {
    constructor() {
        super(Message)
    }
}
export const messageREpostory= new MESSAGREpostory()