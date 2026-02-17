import nodemailer from "nodemailer";
import { config } from "dotenv";
import {
  MailSetting,
  mailSettingSchema,
} from "../models/AdminSettings/mailSetting.js";
import { getEmailTemplate } from "../services/emailTemplate/emailTemplate.service.js";
import { User, userSchema } from "../models/User/user.js";
import { Company } from "../models/Company/company.js";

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
    
    // Fetch user to get company details (needed for fallback settings AND for CC logic)
    const user = await UserModel.findById(userId).select("company userType");

    // 2. Fallback: If not found, check Company Admin settings
    if (!mailSettings) {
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

    // 3. Add Company Email to CC
    
    // Use Master User to ensure we get the 'company' field (Tenant User might not have it populated)
    const masterUser = await User.findById(userId).select("company");

    if (masterUser && masterUser.company) {
      const company = await Company.findById(masterUser.company);
      
      if (company && company.email) {
        if (message.cc) {
          if (Array.isArray(message.cc)) {
            message.cc.push(company.email);
          } else {
            message.cc = [message.cc, company.email];
          }
        } else {
          message.cc = company.email;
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
