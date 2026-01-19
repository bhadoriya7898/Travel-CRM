export const zodError = (msg, issues) => {
  const err = new Error(msg || "Validation error !");
  err.issues = issues;
  return err;
};
