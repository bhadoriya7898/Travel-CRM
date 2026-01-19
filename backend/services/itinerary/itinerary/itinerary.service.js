export const formateDayWiseBuildItems = (build) => {
  if (!Array.isArray(build)) return {};
  const result = {};
  build.forEach((dayBlock) => {
    const { day, title, description, ...categories } = dayBlock;
    const formattedDay = formatedDateWithWeekDay(new Date(day));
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
  return result;
};

const formatedDateWithWeekDay = (dateInput) => {
  const date = new Date(dateInput);
  const day = String(date.getDate()).padStart(2, "0"); // zero-padded day
  const month = date.toLocaleString("en-US", { month: "short" }); // "Aug"
  const weekday = date.toLocaleString("en-US", { weekday: "short" }); // "Tue"
  return `${day} ${month} - ${weekday}`;
};
