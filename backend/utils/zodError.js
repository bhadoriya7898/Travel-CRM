export const zodError = (msg, issues) => {
  const err = new Error(msg || "Validation error !");
  err.status = 400;
  err.issues = issues;
  return err;
};
