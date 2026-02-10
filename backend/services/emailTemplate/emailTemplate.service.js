export const getEmailTemplate = async (EmailTemplate, type, branch) => {
  if (!type || !branch) {
    return;
  }
  const template = await EmailTemplate.findOne({ type, branch });
  return template;
};
