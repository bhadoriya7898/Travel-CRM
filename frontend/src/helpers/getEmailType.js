import { EMAIL_TEMPLATES_DATA } from "../constants/emailTemplate.constant";

export const getEmailTemplateByType = (slug) => {
  const email = EMAIL_TEMPLATES_DATA.find(
    ({ slug: emailType }) => emailType === slug
  );
  return email.type;
};
