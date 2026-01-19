import expressAsyncHandler from "express-async-handler";

export const getPixabayImages = expressAsyncHandler(async (req, res) => {
  const query = req.query?.q || "hotel";
  const PIXABAY_URL = `https://pixabay.com/api/?key=52685569-e630228549ec8e17e4a5f2ac4&q=${query}&image_type=photo`;
  const response = await fetch(PIXABAY_URL);
  const data = await response.json();
  res.json(data);
});
