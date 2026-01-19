import { v4 as uuid } from "uuid";
import { Query } from "../models/Query/query.js";
import { Itinerary } from "../models/Itinerary/itinerary.js";
import { Agent } from "../models/Agent/agent.js";
import { Client } from "../models/Client/client.js";
import { Corporate } from "../models/Corporate/corporate.js";
import { User } from "../models/User/user.js";
import { AssignmentCounter } from "../models/AssignmentCounter/assignmentCounter.js";
import mongoose from "mongoose";

export const checkNumber = (num) => {
  return num || 0;
};

export const buildServiceKeys = {
  accommodation: {
    name: "",
    supplier: "",
    category: "",
    checkInDate: "",
    checkOutDate: "",
    net: 0,
    amount: 0,
    _id: "",
    destination: "",
    type: "",
    roomName: "",
    mealPlan: "",
    hotelOption: "",
    checkInTime: "",
    checkOutTime: "",
    description: "",
  },
  activity: {
    name: "",
    date: "",
    supplier: "",
    start: "",
    end: "",
    net: 0,
    amount: 0,
    _id: "",
  },
  transport: {
    name: "",
    date: "",
    start: "",
    supplier: "",
    end: "",
    net: 0,
    amount: 0,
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
    amount: 0,
    _id: "",
  },
  insurance: {
    name: "",
    date: "",
    supplier: "",
    net: 0,
    amount: 0,
    _id: "",
  },
};

export const generateTokenUsingUUID = () => {
  return uuid();
};

export const getMonthName = (num) => {
  if (num < 0 || num > 11) return "N/A";
  const months = [
    "jan",
    "feb",
    "mar",
    "apr",
    "may",
    "jun",
    "jul",
    "aug",
    "sep",
    "oct",
    "nov",
    "dec",
  ];
  return months[num];
};

export const isCurrentMonth = (date) => {
  const createdAtYear = new Date(date).getFullYear();
  const createdAtMonth = new Date(date).getMonth();
  const currYear = new Date().getFullYear();
  const currMonth = new Date().getMonth();
  return createdAtYear === currYear && createdAtMonth === currMonth;
};

export const isCurrentYear = (date) => {
  const createdAtYear = new Date(date).getFullYear();
  const currYear = new Date().getFullYear();
  return createdAtYear === currYear;
};

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const SEARCH_MAP = {
  query: { query: Query },
  itinerary: { itinerary: Itinerary },
  agent: { agent: Agent },
  client: { client: Client },
  corporate: { corporate: Corporate },
  all: {
    query: Query,
    itinerary: Itinerary,
    agent: Agent,
    client: Client,
    corporate: Corporate,
  },
};

export const getSearchQueryByModel = (model, searchTerm, notNumber) => {
  const searchString = { $regex: searchTerm, $options: "i" };
  const searchId = Number(searchTerm);
  switch (model) {
    case "query":
      return notNumber
        ? {
            $or: [
              { destination: searchString },
              { firstName: searchString },
              { lastName: searchString },
            ],
          }
        : {
            count: searchId,
          };
    case "itinerary":
      return notNumber
        ? {
            $or: [
              { itineraryName: searchString },
              { destination: searchString },
            ],
          }
        : {
            count: searchId,
          };
    case "client":
      return notNumber
        ? {
            $or: [
              { firstName: searchString },
              { lastName: searchString },
              { city: searchString },
            ],
          }
        : {
            count: searchId,
          };
    case "agent":
      return notNumber
        ? {
            $or: [
              { firstName: searchString },
              { lastName: searchString },
              { companyName: searchString },
              { city: searchString },
            ],
          }
        : {
            count: searchId,
          };
    case "corporate":
      return notNumber
        ? {
            $or: [
              { firstName: searchString },
              { lastName: searchString },
              { companyName: searchString },
              { city: searchString },
            ],
          }
        : {
            count: searchId,
          };
    default:
      return {};
  }
};

export async function getDescendantRoleIds(rootId, rolesByBranch) {
  const collect = [];
  const stack = [rootId];
  while (stack.length) {
    const current = stack.pop();
    collect.push(current.toString());
    const children = rolesByBranch.filter(
      (r) => r.parent && r.parent.toString() === current.toString()
    );
    for (const child of children) {
      stack.push(child._id.toString());
    }
  }
  return collect;
}

export const getAssignments = async (rolesInBranch, branch) => {
  const DEPARTMENT_ROOTS = ["Sales", "Operations", "Accountant"];
  const departmentAssignments = [];

  for (const deptName of DEPARTMENT_ROOTS) {
    const rootRole = rolesInBranch.find(
      (r) => r.name.trim().toLowerCase() === deptName.toLowerCase()
    );
    if (!rootRole) continue;

    const roleIds = await getDescendantRoleIds(rootRole._id, rolesInBranch);

    const users = await User.find({
      branch,
      role: { $in: roleIds.map((id) => new mongoose.Types.ObjectId(id)) },
      status: "active",
    }).sort({ rolePriority: 1 });

    if (!users.length) continue;

    let counterDoc = await AssignmentCounter.findOne({
      branch,
      role: rootRole._id,
    });
    if (!counterDoc) {
      counterDoc = await AssignmentCounter.create({
        branch,
        role: rootRole._id,
        counter: 0,
      });
    }
    const nextUser = users[counterDoc.counter % users.length];
    departmentAssignments.push(nextUser._id);

    counterDoc.counter = (counterDoc.counter + 1) % users.length;
    await counterDoc.save();
  }
  return departmentAssignments;
};

export const formateDateTime = (date, time) => {
  if (!date || !time) return;

  const dateTimeString = `${date}T${time}:00.000`;

  const dateObj = new Date(dateTimeString);

  return dateObj;
};

export const formatLocalDate = (date) => {
  return (
    date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(date.getDate()).padStart(2, "0")
  );
};

export const isDateRangeWithin = (fromDate, toDate, date) => {
  const from = new Date(fromDate);
  const to = new Date(toDate);
  const selectedDate = new Date(date);
  if (isNaN(from) || isNaN(to) || isNaN(selectedDate)) {
    return false;
  }
  return from <= selectedDate && to >= selectedDate;
};
