import nodemailer from "nodemailer";
import { config } from "dotenv";
import { MailSetting } from "../models/AdminSettings/mailSetting.js";
import { getEmailTemplate } from "../services/emailTemplate/emailTemplate.service.js";

config();

export const sendEmail = async (message, userId) => {
  try {
    //! Get mail settings by userid :
    const mailSettings = await MailSetting.findOne({ user: userId });
    //! Create a transport object :
    const transport = nodemailer.createTransport({
      host: mailSettings?.smtpServer || "smtp.gmail.com",
      port: mailSettings?.port || 587,
      secure: false,
      auth: {
        user: mailSettings?.email || process.env.GMAIL_USER,
        pass: mailSettings?.password || process.env.APP_PWD,
      },
    });

    //! Send Mail :
    const info = await transport.sendMail(message);
    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.log(error);
    throw new Error("Email sending failed!");
  }
};

export const emailHtml = async ({ body, type, branch }) => {
  const template = await getEmailTemplate(type, branch);
  return `
  <div style="max-width:640px;margin:0 auto;padding:24px;background:#f3f4f6;">
     <div style="background:#ffffff;border-radius:12px;overflow:hidden;">
       <div style="padding:16px 20px;">
           ${template?.header || ""}
           ${body}
           ${template?.footer || ""}
       </div>
      </div>
  </div>
  `;
};
