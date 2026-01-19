const formatDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export default formatDate;

export function formatWorkingHours(hours) {
  // If hours is null or not a number, display '--'
  if (typeof hours !== "number" || isNaN(hours)) {
    return "--";
  }
  // If working hours less than 1, show in minutes (rounded to 1 decimal if needed)
  if (hours < 1) {
    const minutes = hours * 60;
    const rounded = minutes.toFixed(0);
    return `${rounded} min`;
  }
  // Otherwise, show hours (rounded to 2 decimal places)
  const roundedHours = Math.round(hours * 100) / 100;
  return `${roundedHours} hr`;
}

export function getTimeFromTimestamp(timestamp) {
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12; // convert 0 to 12
  const minutesStr = minutes < 10 ? "0" + minutes : minutes;

  return `${hours}:${minutesStr} ${ampm}`;
}
