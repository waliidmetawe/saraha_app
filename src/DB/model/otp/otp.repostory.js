import { DBrepostory } from "../../db.repostory.js";
import { Otp } from "./otp.model.js";

class OtpRepsitory extends DBrepostory {
    constructor() {
        super(Otp);
    }
}

export const otpRepsitory = new OtpRepsitory();