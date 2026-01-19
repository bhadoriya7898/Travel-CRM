import { ToWords } from "to-words";

export const QUERY_ACTIVE_TABS = [
  "queryDetails",
  "proposals",
  "mails",
  "followup",
  "supplierCommunication",
  "postSalesSupplier",
  "voucher",
  "billing",
  "guestDocuments",
];

export const getTotal = (...rest) => {
  let sum = 0;
  for (let i = 0; i < rest.length; i++) {
    if (isNaN(rest[i])) continue;
    sum += Number(rest[i]);
  }
  return sum;
};

export const CITY_TO_TIMEZONES = {
  "los angeles": "America/Los_Angeles",
  "new york": "America/New_York",
  chicago: "America/Chicago",
  houston: "America/Chicago",
  phoenix: "America/Phoenix",
  philadelphia: "America/New_York",
  "san antonio": "America/Chicago",
  "san diego": "America/Los_Angeles",
  dallas: "America/Chicago",
  "san jose": "America/Los_Angeles",

  london: "Europe/London",
  paris: "Europe/Paris",
  berlin: "Europe/Berlin",
  madrid: "Europe/Madrid",
  rome: "Europe/Rome",
  moscow: "Europe/Moscow",
  amsterdam: "Europe/Amsterdam",
  vienna: "Europe/Vienna",
  prague: "Europe/Prague",
  budapest: "Europe/Budapest",

  tokyo: "Asia/Tokyo",
  seoul: "Asia/Seoul",
  beijing: "Asia/Shanghai",
  shanghai: "Asia/Shanghai",
  bangkok: "Asia/Bangkok",
  "hong kong": "Asia/Hong_Kong",
  singapore: "Asia/Singapore",
  jakarta: "Asia/Jakarta",
  delhi: "Asia/Kolkata",
  kolkata: "Asia/Kolkata",
  mumbai: "Asia/Kolkata",

  sydney: "Australia/Sydney",
  melbourne: "Australia/Melbourne",
  brisbane: "Australia/Brisbane",
  perth: "Australia/Perth",
  adelaide: "Australia/Adelaide",

  dubai: "Asia/Dubai",
  jeddah: "Asia/Riyadh",
  riyadh: "Asia/Riyadh",
  "tel aviv": "Asia/Tel_Aviv",

  "cape town": "Africa/Johannesburg",
  lagos: "Africa/Lagos",
  nairobi: "Africa/Nairobi",
  casablanca: "Africa/Casablanca",
  cairo: "Africa/Cairo",

  "sao paulo": "America/Sao_Paulo",
  "buenos aires": "America/Argentina/Buenos_Aires",
  "rio de janeiro": "America/Sao_Paulo",
  lima: "America/Lima",
  bogota: "America/Bogota",

  indore: "Asia/Kolkata",
  ahmedabad: "Asia/Kolkata",
  chennai: "Asia/Kolkata",
  hyderabad: "Asia/Kolkata",
  bangalore: "Asia/Kolkata",
};

export const countryData = [
  { code: "IN", name: "India", dial_code: "+91" },
  { code: "US", name: "United States", dial_code: "+1" },
  { code: "GB", name: "United Kingdom", dial_code: "+44" },
  { code: "AE", name: "United Arab Emirates", dial_code: "+971" },
  { code: "CA", name: "Canada", dial_code: "+1" },
  { code: "AU", name: "Australia", dial_code: "+61" },
  { code: "DE", name: "Germany", dial_code: "+49" },
  { code: "FR", name: "France", dial_code: "+33" },
  { code: "SA", name: "Saudi Arabia", dial_code: "+966" },
  { code: "CN", name: "China", dial_code: "+86" },
  { code: "JP", name: "Japan", dial_code: "+81" },
  { code: "SG", name: "Singapore", dial_code: "+65" },
  { code: "QA", name: "Qatar", dial_code: "+974" },
].sort((a, b) => a.name.localeCompare(b.name));

export const formateTime = (time) => {
  if (!time) return "--:--";

  try {
    // 1. Handle "HH:MM" or "HH:MM:SS" strings
    if (typeof time === "string" && time.includes(":")) {
      const parts = time.split(":");
      let hours = parseInt(parts[0], 10);
      const minutes = parseInt(parts[1], 10);

      // Validate parsing
      if (isNaN(hours) || isNaN(minutes)) return "--:--";

      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'

      const strMinutes = minutes < 10 ? `0${minutes}` : minutes;

      return `${hours}:${strMinutes} ${ampm}`;
    }

    // 2. Handle Date objects or ISO strings
    const date = new Date(time);
    if (isNaN(date.getTime())) return "--:--";

    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch (error) {
    console.error("Error formatting time:", error);
    return "--:--";
  }
};

export const getTimeDifference = (start, end) => {
  if (!start || !end) return "--";

  try {
    const [startH, startM] = start.split(":").map(Number);
    const [endH, endM] = end.split(":").map(Number);

    const startTotalMinutes = startH * 60 + startM;
    const endTotalMinutes = endH * 60 + endM;

    let diffMinutes = endTotalMinutes - startTotalMinutes;

    if (diffMinutes < 0) {
      diffMinutes += 24 * 60;
    }

    const durationHours = Math.floor(diffMinutes / 60);
    const durationMinutes = diffMinutes % 60;

    if (durationHours > 0 && durationMinutes > 0) {
      return `${durationHours}h ${durationMinutes}m`;
    } else if (durationHours > 0) {
      return `${durationHours}h`;
    } else {
      return `${durationMinutes}m`;
    }
  } catch (error) {
    console.error("Error calculating time difference:", error);
    return "--";
  }
};

export const toWord = (amt) => {
  const toWords = new ToWords({
    localeCode: "en-IN",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        name: "Rupee",
        plural: "Rupees",
        symbol: "₹",
        fractionalUnit: {
          name: "Paise",
          plural: "Paise",
          symbol: "",
        },
      },
    },
  });
  return toWords.convert(amt);
};
