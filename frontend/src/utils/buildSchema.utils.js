export const buildServiceKeys = {
  accommodation: {
    name: "",
    supplier: "",
    category: "",
    checkInDate: "",
    checkOutDate: "",
    net: 0,
    _id: "",
  },
  activity: {
    name: "",
    date: "",
    supplier: "",
    start: "",
    end: "",
    net: 0,
    _id: "",
  },
  transport: {
    name: "",
    date: "",
    start: "",
    supplier: "",
    end: "",
    net: 0,
    _id: "",
  },
  flight: {
    name: "",
    flightNumber: 0,
    date: "",
    supplier: "",
    start: "",
    end: "",
    net: 0,
    _id: "",
  },
  insurance: {
    name: "",
    date: "",
    supplier: "",
    net: 0,
    _id: "",
  },
  meal: {
    name: "",
    supplier: "",
    date: "",
    start: "",
    end: "",
    net: 0,
    _id: "",
  },
};



export const hasMeaningfulData = (obj) => {
  if (!obj || typeof obj !== "object") return false;

  return Object.entries(obj).some(([key, value]) => {
    // ignore numeric defaults like 0
    if (typeof value === "number" && value === 0) return false;
    // ignore empty string / null / undefined
    if (value === "" || value === null || value === undefined) return false;
    // if value is array but empty
    if (Array.isArray(value) && value.length === 0) return false;
    // if nested object (like supplier)
    if (typeof value === "object" && !hasMeaningfulData(value)) return false;


    return true; // if anything has a real value
  });
};
