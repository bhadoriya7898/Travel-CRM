function findPriceObjectByDate(priceList = [], checkInDate) {
  if (!Array.isArray(priceList) || !checkInDate) return null;
  const checkDate = new Date(checkInDate);
  const matched = priceList.filter((p) => {
    const from = new Date(p.fromDate);
    const to = new Date(p.toDate);
    return checkDate >= from && checkDate <= to;
  });
  if (matched.length > 1) {
    return matched.sort(
      (a, b) =>
        new Date(a.toDate) -
        new Date(a.fromDate) -
        (new Date(b.toDate) - new Date(b.fromDate))
    )[0];
  }
  return matched[0] || null;
}

const updateDefaultNetPrice = (item, price) => {
  if (!item || !price) return 0;

  let net = 0;

  switch (item.category) {
    case "accommodation":
      net =
        (Number(item.single) || 0) * (Number(price.single) || 0) +
        (Number(item.double) || 0) * (Number(price.double) || 0) +
        (Number(item.triple) || 0) * (Number(price.triple) || 0) +
        (Number(item.quad) || 0) * (Number(price.quad) || 0) +
        (Number(item.cwb) || 0) * (Number(price.cwb) || 0) +
        (Number(item.cnb) || 0) * (Number(price.cnb) || 0);

      break;

    case "activity":
      net =
        (Number(item.adult) || 0) * (Number(price.adultRate) || 0) +
        (Number(item.child) || 0) * (Number(price.childRate) || 0);
      break;

    case "transport":
      net = (Number(item.vehicleCount) || 0) * (Number(price.vehicleCost) || 0);
      break;

    case "flight":
      net = (Number(item.ticketCount) || 0) * (Number(price.ticketCost) || 0);
      break;

    case "insurance":
      net =
        (Number(item.personCount) || 0) * (Number(price.insuranceCost) || 0);
      break;

    default:
      net = 0;
  }

  return net;
};

const extractFieldFromBuildItem = (item, category) => {
  let tempField = null;
  switch (category) {
    case "accommodation":
      tempField = item.checkInDate;
      break;

    case "activity":
      tempField = item.date;
      break;

    case "transport":
      tempField = item.date;
      break;

    case "flight":
      tempField = item.date;
      break;

    case "insurance":
      tempField = item.date;
      break;
  }

  return tempField;
};

export {
  findPriceObjectByDate,
  updateDefaultNetPrice,
  extractFieldFromBuildItem,
};
