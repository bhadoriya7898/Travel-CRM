import nodemailer from "nodemailer";
import { config } from "dotenv";
import {
  MailSetting,
  mailSettingSchema,
} from "../models/AdminSettings/mailSetting.js";
import { getEmailTemplate } from "../services/emailTemplate/emailTemplate.service.js";
import { User, userSchema } from "../models/User/user.js";

config();

export const sendEmail = async (message, userId, req) => {
  try {
    let mailSettings;

    // Helper to get model (tenant-aware or default)
    const getModel = async (modelName, schema) => {
      if (req && req.getTenantModel) {
        return await req.getTenantModel(modelName, schema);
      }
      return modelName === "MailSetting" ? MailSetting : User;
    };

    const MailSettingModel = await getModel("MailSetting", mailSettingSchema);
    const UserModel = await getModel("User", userSchema);

    // 1. Try finding settings for the specific user
    mailSettings = await MailSettingModel.findOne({ user: userId });

    // 2. Fallback: If not found, check Company Admin settings
    if (!mailSettings) {
      const user = await UserModel.findById(userId).select("company userType");

      // If user exists and has a company
      if (user && user.company) {
        // Find the admin of this company
        const companyAdmin = await UserModel.findOne({
          company: user.company,
          userType: "admin",
          status: "active",
        }).sort({ createdAt: 1 }); // Pick the first created admin if multiple exist

        if (companyAdmin) {
          mailSettings = await MailSettingModel.findOne({
            user: companyAdmin._id,
          });
        }
      }
    }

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
