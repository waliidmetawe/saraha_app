import { DBrepostory } from "../../db.repostory.js";
import { Token } from "./token.model.js";

class TokenRepsitory extends DBrepostory {
    constructor() {
        super(Token);
    }
}

export const tokenRepsitory = new TokenRepsitory();