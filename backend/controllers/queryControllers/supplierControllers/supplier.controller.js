import { supplierSchema } from "../../../models/AdminSettings/supplier.js";
import { emailSchema } from "../../../models/Email/email.js";
import { querySchema } from "../../../models/Query/query.js";
import { supplierPaymentsSchema } from "../../../models/SupplierPayments/supplierPayments.js";
import { getImagePath } from "../../../utils/getImagePath.js";
import { emailHtml, sendEmail } from "../../../utils/sendEmail.js";
import { buildServiceKeys } from "../../../utils/utils.js";
import asyncHandler from "express-async-handler";
import { emailValidator } from "../../../validators/email.validate.js";

// Remove asyncHandler as it is used as a helper function, passing req to it
export const addPostSalesSuppliers = async (queryId, req) => {
  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId).lean();
  const confirmedProposal = query.proposals.find((prop) => prop.confirmed);
  if (!confirmedProposal) {
    throw new Error("Itinerary not confirmed yet");
  }
  const itinerary = confirmedProposal.itinerary;
  const build = itinerary.build;
  const postSalesSupplier = {
    accommodation: [],
    activity: [],
    transport: [],
    flight: [],
    insurance: [],
  };
  build.forEach((dayBuild) => {
    Object.entries(dayBuild).map(([key, values]) => {
      if (!(key in buildServiceKeys)) return;
      const priceDetails = itinerary.pricing.find(
        ({ category }) => category === key
      );
      postSalesSupplier[key] = postSalesSupplier[key].concat(
        values.map((data) => {
          const obj = {};
          Object.keys(buildServiceKeys[key]).forEach((k) => {
            obj[k] = data[k];
          });
          obj.status = "pending";
          obj.amount = obj.net + priceDetails?.price?.tax || 0;
          obj.payment = 0;
          return obj;
        })
      );
    });
  });
  const updatedQuery = await Query.findByIdAndUpdate(
    queryId,
    {
      postSalesSupplier: postSalesSupplier,
    },
    { runValidators: true, new: true }
  );
  return updatedQuery.postSalesSupplier;
};

export const updateSupplierPayment = asyncHandler(async (req, res) => {
  const {
    queryId,
    service,
    serviceId,
    confirmationNo,
    amount,
    cancellation,
    paymentDate,
    pending,
  } = req.body;
  if (
    !service ||
    !queryId ||
    !serviceId ||
    !confirmationNo ||
    !amount ||
    !paymentDate ||
    !pending
  ) {
    throw new Error("Missing required fields !");
  }
  if (!(service in buildServiceKeys)) {
    throw new Error("Invalid service !");
  }

  const Query = await req.getTenantModel("Query", querySchema);
  const SupplierPayment = await req.getTenantModel("SupplierPayment", supplierPaymentsSchema);

  const query = await Query.findById(queryId);
  if (!query) {
    throw new Error("Query not found !");
  }
  if (!req.file || !req.file.filename) {
    throw new Error("Payment proof not found !");
  }
  const image = getImagePath(req.file.filename);
  if (!image) {
    throw new Error("Failed to create image path");
  }

  const newSupplierPayment = await SupplierPayment.create({
    serviceId,
    confirmationNo,
    amount,
    cancellation,
    paymentDate,
    pending,
    paymentProof: image,
    query: queryId,
  });

  query.postSalesSupplier[service] = query.postSalesSupplier[service].map(
    (item) => {
      if (item._id.toString() === serviceId) {
        const obj = {
          ...item,
          status: pending == 0 ? "complete" : "partial",
          payment: Number(item.payment || 0) + Number(amount),
          supplierPayments: item.supplierPayments
            ? [...item.supplierPayments, newSupplierPayment]
            : [newSupplierPayment],
        };
        return obj;
      }
      return item;
    }
  );

  await query.save();

  res.status(201).json({
    success: true,
    message: "Supplier payment updated successfully !",
    supplierPayment: newSupplierPayment,
  });
});

export const sendMailToSupplier = asyncHandler(async (req, res) => {
  const { _id, supplierIds, subject, cc, body, from } = req.body;
  if (!_id || (supplierIds && supplierIds.length === 0)) {
    throw new Error("Query id and suppiler ids is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);
  const Email = await req.getTenantModel("Email", emailSchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const supplierEmails = [];
  for (let i = 0; i < supplierIds.length; i++) {
    const supplier = await Supplier.findById(supplierIds[i]);
    if (!supplier) {
      throw new Error("Supplier not found !");
    }
    supplierEmails.push(supplier.email);
  }
  const cC = cc?.split(",") || [];
  const messageValidate = emailValidator.safeParse({
    from,
    to: supplierEmails[0],
    subject,
    cC: [...cC, ...supplierEmails],
    body,
  });
  if (!messageValidate.success) {
    throw new Error("Email validation failed !");
  }
  const email = await Email.create({ ...messageValidate.data, cc: cC });
  if (!email) {
    throw new Error("Unable to create email !");
  }
  const html = await emailHtml({
    body: body,
    type: "supplier_query_email",
    branch: query.branch,
  });

  //! Create Message :
  const message = {
    from,
    to: supplierEmails[0],
    subject,
    cC: cC,
    html: html,
  };
  //! Send Email :
  await sendEmail(message, req.userAuth._id, req);

  query.suppliersCommunication.push({
    supplier: supplierIds,
    email: email._id,
  });
  await query.save();
  res.status(201).json({ success: true, message: "Email sent successfully !" });
});

