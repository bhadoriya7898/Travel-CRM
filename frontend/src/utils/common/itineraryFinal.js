import { fomatedDateWithWeekDay } from "../daysFromDate";

export const formateDayWiseBuildItems = (build) => {
  if (!Array.isArray(build)) return {};
  const result = {};
  build.forEach((dayBlock) => {
    const { day, title, description, ...categories } = dayBlock;
    const formattedDay = fomatedDateWithWeekDay(new Date(day));
    if (!result[formattedDay]) result[formattedDay] = { data: [], dayInfo: {} };
    Object.keys(categories).forEach((key) => {
      if (Array.isArray(categories[key])) {
        categories[key].forEach((item) => {
          result[formattedDay].data.push({ service: key, ...item });
        });
      }
    });

    result[formattedDay].dayInfo = {
      title: title || "",
      description: description || "",
      year: new Date(day).getFullYear(),
    };
  });
  console.log(result);
  return result;
};
