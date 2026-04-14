import nodemailer from 'nodemailer'
export const sendmail=({to,subject,html}={})=>{
    const transporter=nodemailer.createTransport({
      service:"gmail",
      host:"smtp.gmail.com",
      port:587,
      auth:{
        user:"waliidmetawe1122@gmail.com",
        pass:"avtd aqxl cjit ambd"
      }
    })
transporter.sendMail({
    from:'" anonymous app "<waliidmetawe1122@gmail.com>',
    to,
    subject,
    html
})
}
