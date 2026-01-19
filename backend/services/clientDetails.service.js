import { Query } from "../models/Query/query.js";

export const getClientDetails = async (clientId) => {
  const clientDetails = {
    queries: [],
    followups: [],
    invoices: [],
    documents: [],
  };
  const queriesByClient = await Query.find({ client: clientId }).populate({
    path: "followups",
    model: "Followup",
    populate: {
      path: "assignTo",
      model: "User",
      select: "firstName lastName role",
      populate: {
        path: "role",
        model: "Role",
      },
    },
  });
  if (queriesByClient.length === 0) return clientDetails;
  queriesByClient.forEach(
    ({
      count,
      followups,
      destination,
      fromDate,
      toDate,
      status,
      createdAt,
      billings,
      guestDetails,
    }) => {
      clientDetails.queries = [
        ...clientDetails.queries,
        {
          id: count,
          destination,
          from: fromDate,
          to: toDate,
          status,
          date: createdAt,
        },
      ];
      clientDetails.followups = [...clientDetails.followups, ...followups];
      clientDetails.invoices = [
        ...clientDetails.invoices,
        billings.map(({ paymentId, amount, paymentDate, status }) => ({
          paymentId,
          amount,
          paymentDate,
          status,
          received: status !== "paid" ? 0 : amount,
        })),
      ];
      clientDetails.documents = [
        ...clientDetails.documents,
        guestDetails.map(
          ({ firstName, lastName, gender, dateOfBirth, documents }) => ({
            firstName,
            lastName,
            gender,
            dateOfBirth,
            documents,
          })
        ),
      ];
    }
  );
  return clientDetails;
};
