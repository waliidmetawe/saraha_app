 export class ConfilctException extends Error {
    constructor(message){
        super(message,{cause:409})
    }
}
export class NotFoudException extends Error {
    constructor(message){
        super(message,{cause:404})
    }
}

export class UnauthOrizedException extends Error {
    constructor(message){
        super(message,{cause:401})
    }
}
 
export class BadRequestException extends Error {
   
    constructor(message,details){
        super(message,{cause:409})
        this.details=details

        
    }
}