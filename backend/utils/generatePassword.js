import bcrypt from "bcryptjs";

export const generatePassword = () => {
  let password = "";
  for (let i = 0; i < 8; i++) {
    password += Math.floor(Math.random() * 10);
  }
  return password;
};

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};
