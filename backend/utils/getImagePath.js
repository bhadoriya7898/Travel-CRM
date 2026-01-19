import { config } from "dotenv";
import fs from "fs";
import path from "path";

config();

export const getImagePath = (fileName) => {
  return `${process.env.SERVER_URI}/uploads/${fileName}`;
};

export const deleteOldImage = (fileName) => {
  try {
    fs.unlinkSync(path.join(process.cwd(), "uploads", fileName), (err) => {
      throw new Error("Image upload failed !");
    });
  } catch (error) {
    console.log(error);
  }
};
