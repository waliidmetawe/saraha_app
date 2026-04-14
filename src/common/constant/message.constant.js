function generatemessage(entitiy){
    return {
        alreadyExsit:`${entitiy} already exsits`,
        notfound:`${entitiy} not found`,
        created:`${entitiy} created successfuly`,
        updated:`${entitiy} updated successfuly`,
        deleted:`${entitiy} deleted successfuly`,
        failtocreate:`${entitiy} fail to craeted`,
        failtoupdate:`${entitiy} fail to update`,
        failtodelete:`${entitiy} fail to delate`
    }
}
export const SYS_MESSAGE={
    user:generatemessage("user"),
    Message:generatemessage("message"),
    category:generatemessage("category")

}