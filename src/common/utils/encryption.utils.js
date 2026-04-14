import crypto from 'node:crypto'
import { Buffer } from 'node:buffer'
export function encryption(plantext){
    const iv = crypto.randomBytes(16)
   const ciher= crypto.createCipheriv("aes-256-cbc",
    Buffer.from("12345678123456781234567812345678"),
    iv
)
let encryptdata =ciher.update(plantext,"utf-8","hex")
encryptdata+=ciher.final("hex")
return `${iv.toString("hex")}:${encryptdata}`
};
export function decryption(encryptdata){
    const[iv,encryptValue]=  encryptdata.split(":")
    const ivBufferlike= Buffer.from(iv,'hex')
  const dciher = crypto.createDecipheriv("aes-256-cbc",
       Buffer.from ("12345678123456781234567812345678"),
        ivBufferlike
    )
   let decrypted= dciher.update(encryptValue,"hex","utf-8")
   decrypted+=dciher.final("utf-8")
   return decrypted;
}