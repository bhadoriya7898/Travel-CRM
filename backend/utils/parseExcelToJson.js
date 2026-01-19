import XLSX from "xlsx";

export const parseExcelToJson = (buffer) => {
  const workbook = XLSX.read(buffer, { type: "buffer" });

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json(sheet, { raw: false });
  return jsonData;
};

export const excelDateToJSDate = (serial) => {
  const utc_days = Math.floor(serial - 25569);
  const utc_value = utc_days * 86400;
  const date_info = new Date(utc_value * 1000);

  const year = date_info.getUTCFullYear();
  let month = date_info.getUTCMonth() + 1;
  let day = date_info.getUTCDate();

  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;

  return `${year}-${month}-${day}`;
};

export const restructureMultipleHotels = (
  flatData,
  addBy,
  branchId,
  supplier
) => {
  const hotelMap = new Map();
  flatData.forEach((row) => {
    const hotelKey = row.name;
    if (!hotelMap.has(hotelKey)) {
      hotelMap.set(hotelKey, {
        name: row.name,
        category: row.category,
        destination: row.destination,
        hotelDetails: row.hotelDetails,
        contactPerson: row.contactPerson,
        email: row.email,
        mobile: row.mobile,
        status: row.status,
        addBy,
        branch: branchId,
        supplier,
        price: [],
        image: row.image || null,
      });
    }

    hotelMap.get(hotelKey).price.push({
      fromDate: row["price.fromDate"],
      toDate: row["price.toDate"],
      roomType: row["price.roomType.$oid"],
      mealPlan: row["price.mealPlan.$oid"],
      single: row["price.single"],
      double: row["price.double"],
      triple: row["price.triple"],
      cwb: row["price.cwb"] || null,
      cnb: row["price.cnb"] || null,
    });
  });

  return Array.from(hotelMap.values());
};

export const restrucutreSuppliersData = (flatData, addBy, branchId) => {
  return flatData.map(
    ({ firstName, lastName, email, mobile, companyName, address, city }) => ({
      firstName,
      lastName,
      email,
      mobile,
      companyName,
      address,
      city,
      addBy,
      branch: branchId,
    })
  );
};

export const restrucutreDestinationsData = (flatData, branchId) => {
  return flatData.map(({ name }) => ({
    name,
    branch: branchId,
  }));
};

export const restructureActivityData = (flatData, addBy, branch, supplier) => {
  const activityMap = new Map();
  flatData.forEach((row) => {
    const activityKey = row.name;
    if (!activityMap.has(activityKey)) {
      activityMap.set(activityKey, {
        name: row.name,
        destination: row.destination,
        activityDetails: row.activityDetails,
        status: row.status,
        addBy,
        branch,
        supplier,
        price: [],
        image: row.image || null,
      });
    }

    activityMap.get(activityKey).price.push({
      fromDate: row["price.fromDate"],
      toDate: row["price.toDate"],
      adultRate: row["price.adultRate"],
      childRate: row["price.childRate"],
    });
  });

  return Array.from(activityMap.values());
};

export const restructureTransferData = (flatData, addBy, branch, supplier) => {
  const transferMap = new Map();
  flatData.forEach((row) => {
    const transferKey = row.name;
    if (!transferMap.has(transferKey)) {
      transferMap.set(transferKey, {
        name: row.name,
        destination: row.destination,
        transferDetails: row.transferDetails,
        status: row.status,
        addBy,
        branch,
        supplier,
        price: [],
        image: row.image || null,
      });
    }

    transferMap.get(transferKey).price.push({
      fromDate: row["price.fromDate"],
      toDate: row["price.toDate"],
      type: row["price.type"],
      adultRate: row["price.adultRate"],
      childRate: row["price.childRate"],
      vehicleCost: row["price.vehicleCost"],
      capacity: row["price.capacity"],
    });
  });

  return Array.from(transferMap.values());
};

export const restructureDayItineraryData = (
  flatData,
  addBy,
  branch,
  suppiler
) => {
  return flatData.map(({ title, destination, details, image, status }) => ({
    title,
    destination,
    details,
    image,
    status,
    addBy,
    branch,
    suppiler,
  }));
};

export const restructureRoomTypesData = (flatData, addBy, branch) => {
  return flatData.map(({ name, status }) => ({ name, status, addBy, branch }));
};

export const restructureCurrencyData = (flatData, branch) => {
  return flatData.map(({ name, status }) => ({ name, status, branch }));
};

export const restructureLeadSourceData = (flatData, addBy, branch) => {
  return flatData.map(({ name, status }) => ({ name, status, addBy, branch }));
};

export const restructureMealPlansData = (flatData, addBy, branch) => {
  return flatData.map(({ name, status }) => ({ name, status, addBy, branch }));
};

export const restructurePackageThemesData = (flatData, addBy, branch) => {
  return flatData.map(({ name, status }) => ({ name, status, addBy, branch }));
};
