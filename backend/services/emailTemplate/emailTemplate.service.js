import { EmailTemplate } from "../../models/AdminSettings/emailTemplate.model.js";

export const getEmailTemplate = async (type, branch) => {
  if (!type || !branch) {
    return;
  }
  const template = await EmailTemplate.findOne({ type, branch });
  return template;
};
