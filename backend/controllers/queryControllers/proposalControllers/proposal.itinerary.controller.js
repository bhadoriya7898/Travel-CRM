import ejs from "ejs";
import asyncHandler from "express-async-handler";
import path from "path";
import puppeteer from "puppeteer";
import { Query, querySchema } from "../../../models/Query/query.js";
import { formateDayWiseBuildItems } from "../../../services/itinerary/itinerary/itinerary.service.js";
import { deleteOldImage, getImagePath } from "../../../utils/getImagePath.js";
import { emailHtml, sendEmail } from "../../../utils/sendEmail.js";
import { itineraryInitialValidator } from "../../../validators/itinerary.validate.js";
import { ITINERARY_SHARE_EMAIL_BODY } from "../../../constants/emailTemplate.constant.js";
import { organisationSettingsSchema } from "../../../models/OrganisationSettings/organisationSettings.js";
import { defaultSettingsSchema } from "../../../models/DefaultSettings/defaultSettings.js";

export const createProposalItinerary = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { state } = req.query;
  if (!state) return next(new Error("State required!"));

  const TenantQuery = await req.getTenantModel("Query", querySchema);
  const queryDoc = await TenantQuery.findById(queryId);
  if (!queryDoc) return next(new Error("Query not found!"));
  const proposal = queryDoc.proposals.id(proposalId);
  if (!proposal) return next(new Error("Proposal not found!"));

  const proposalIdx = queryDoc.proposals.findIndex((p) =>
    p._id.equals(proposalId)
  );

  if (state === "initial") {
    const result = itineraryInitialValidator.safeParse(req.body);
    if (!result.success)
      return next(
        zodError("Initial Itinerary validation failed!", result.error)
      );
    proposal.itinerary = {
      ...result.data,
      user: req?.userAuth?._id,
    };
    queryDoc.markModified(`proposals.${proposalIdx}.itinerary`);
  }

  await queryDoc.save();

  res.status(201).json({
    success: true,
    message:
      "Proposal itinerary " +
      (state === "initial" ? "created" : "updated") +
      " successfully!",
    proposal,
  });
});

export const updateProposalItinerary = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { state } = req.query;
  const TenantQuery = await req.getTenantModel("Query", querySchema);
  const queryDoc = await TenantQuery.findById(queryId);
  if (!queryDoc) return next(new Error("Query not found!"));
  const proposal = queryDoc.proposals.id(proposalId);
  if (!proposal) return next(new Error("Proposal not found!"));

  const proposalIdx = queryDoc.proposals.findIndex((p) =>
    p._id.equals(proposalId)
  );

  if (state === "initial") {
    const result = itineraryInitialValidator.safeParse(req.body);
    if (!result.success)
      return next(
        zodError("Initial Itinerary validation failed!", result.error)
      );
    proposal.itinerary = { ...proposal.itinerary, ...result.data };
    queryDoc.markModified(`proposals.${proposalIdx}.itinerary`);
  }

  await queryDoc.save();

  res.status(201).json({
    success: true,
    message: "Proposal itinerary updated successfully!",
    proposal,
  });
});

export const editProposalBuildImages = asyncHandler(async (req, res) => {
  const { queryId, proposalId } = req.params;
  const { _id, category } = req.body;
  if (!req.file) throw new Error("Image is required!");
  const imgUrl = getImagePath(req.file.filename);

  const TenantQuery = await req.getTenantModel("Query", querySchema);
  const queryDoc = await TenantQuery.findById(queryId);
  if (!queryDoc) throw new Error("Query not found!");

  const proposal = queryDoc.proposals.id(proposalId);
  if (!proposal || !proposal.itinerary)
    throw new Error("Proposal/Itinerary not found!");

  for (const build of proposal.itinerary.build) {
    if (Array.isArray(build[category])) {
      const item = build[category].find((item) => item._id.toString() === _id);
      if (item) {
        item.image = imgUrl;
        await queryDoc.save();
        return res.status(201).json({
          success: true,
          message: "Image updated successfully!",
          item,
        });
      }
    }
  }
  throw new Error("Image updation failed!");
});

export const editProposalItineraryCoverImage = asyncHandler(
  async (req, res) => {
    const { queryId, proposalId } = req.params;
    if (!req.file) throw new Error("Cover image is required!");
    const imgUrl = getImagePath(req.file.filename);

    const TenantQuery = await req.getTenantModel("Query", querySchema);
    const queryDoc = await TenantQuery.findById(queryId);
    if (!queryDoc) throw new Error("Query not found!");

    const proposal = queryDoc.proposals.id(proposalId);
    if (!proposal || !proposal.itinerary)
      throw new Error("Proposal/Itinerary not found!");

    if (proposal.itinerary.coverImage) {
      const imgArr = proposal.itinerary.coverImage.split("/");
      const oldImgName = imgArr[imgArr.length - 1];
      deleteOldImage(oldImgName);
    }

    proposal.itinerary.coverImage = imgUrl;
    await queryDoc.save();

    res.status(201).json({
      success: true,
      message: "Cover image uploaded successfully!",
      coverImage: imgUrl,
    });
  }
);

export const toggleProposalItineraryLinkSharing = asyncHandler(
  async (req, res) => {
    const { queryId, proposalId } = req.params;

    const TenantQuery = await req.getTenantModel("Query", querySchema);
    const queryDoc = await TenantQuery.findById(queryId);
    if (!queryDoc) throw new Error("Query not found!");

    const proposal = queryDoc.proposals.id(proposalId);
    if (!proposal || !proposal.itinerary)
      throw new Error("Proposal/Itinerary not found!");

    proposal.itinerary.linkSharing = !proposal.itinerary.linkSharing;
    await queryDoc.save();

    res.status(201).json({
      success: true,
      message: `Link sharing ${proposal.itinerary.linkSharing ? "enabled" : "disabled"
        }`,
      linkSharing: proposal.itinerary.linkSharing,
    });
  }
);

export const getProposalItineraryPublicLink = asyncHandler(async (req, res) => {
  const { queryId, proposalId, token } = req.params;
  if (!token) throw new Error("Missing token");

  const queryDoc = await Query.findById(queryId)
    .populate({
      path: "user",
      model: "User",
      model: User,
      select: "-password",
    })
    .lean();
  if (!queryDoc) throw new Error("Query not found!");

  const proposal = queryDoc.proposals.find(
    ({ _id }) => _id.toString() === proposalId
  );
  if (!proposal || !proposal.itinerary || proposal.itinerary.token !== token)
    throw new Error("Itinerary not found!");

  let companyDetails = {
    companyName: "Tripocio",
    companyLogo: "/uploads/defaultLogo.png",
    companyAddress: "Not Provided",
    companyEmail: "Not Provided",
    companyPhone: "Not Provided",
    companyGst: "",
  };

  try {
    const OrganisationSetting = await req.getTenantModel("OrganisationSetting", organisationSettingsSchema);
    const DefaultSetting = await req.getTenantModel("DefaultSetting", defaultSettingsSchema);

    if (queryDoc.branch) {
      const orgSettings = await OrganisationSetting.findOne({ branch: queryDoc.branch }).lean();
      const defSettings = await DefaultSetting.findOne({ branch: queryDoc.branch }).lean();

      companyDetails = {
        companyName: orgSettings?.name || "Tripocio",
        companyLogo: defSettings?.itineraryLogo || "/uploads/defaultLogo.png",
        companyAddress: orgSettings?.address || "Not Provided",
        companyEmail: orgSettings?.email || "Not Provided",
        companyPhone: orgSettings?.mobile || "Not Provided",
        companyGst: orgSettings?.gstn || "",
      };
    }
  } catch (err) {
    console.error("Error fetching company details:", err);
  }

  const dayWiseBuildItems = {};

  if (proposal.itinerary.build) {
    proposal.itinerary.build.forEach((dayBlock) => {
      const formattedDay = dayBlock.day;
      dayWiseBuildItems[formattedDay] = [];
      ["accommodation", "activity", "transport", "flight", "insurance"].forEach(
        (key) => {
          if (Array.isArray(dayBlock[key])) {
            dayBlock[key].forEach((item) => {
              dayWiseBuildItems[formattedDay].push({ service: key, ...item });
            });
          }
        }
      );
    });
  }
  res.render("itinerary-public", {
    itineraryDetails: proposal.itinerary,
    companyDetails,
    dayWiseBuildItems,
  });
});

export const updateProposalBuildDayInfo = asyncHandler(async (req, res) => {
  const { queryId, proposalId } = req.params;
  if (!queryId || !proposalId) {
    throw new Error("Query id and ProposalId is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    throw new Error("Query not found !");
  }
  const { title, description, day } = req.body;
  const proposal = query.proposals.id(proposalId);
  if (!proposal) {
    throw new Error("Proposal not found !");
  }
  const buildExist = proposal.itinerary.build.find(
    (dayBuild) => dayBuild.day === day
  );
  if (!buildExist) {
    throw new Error("Please add some services in this day first.");
  }
  proposal.itinerary.build = proposal.itinerary.build.map((dayBuild) =>
    dayBuild.day === day
      ? {
        ...dayBuild,
        title,
        description,
      }
      : dayBuild
  );

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Title and Description updated",
  });
});

export const shareProposalItineraryPrivately = asyncHandler(
  async (req, res) => {
    const { _id, proposalId, cc, message } = req.body;
    if (!proposalId || !_id || !cc || !Array.isArray(cc) || cc.length === 0) {
      throw new Error(
        "Query and Proposal id and cc is required.(cc must be an array)"
      );
    }
    const TenantQuery = await req.getTenantModel("Query", querySchema);
    const query = await TenantQuery.findById(_id);
    if (!query) {
      throw new Error("Query not found !");
    }
    const proposal = query.proposals.id(proposalId);
    if (!proposal) throw new Error("Proposal not found !");
    const itineraryLink = `${process.env.SERVER_URI}/api/v1/itinerary/public/${proposal.itinerary.token}`;
    const html = await emailHtml({
      body: ITINERARY_SHARE_EMAIL_BODY(
        itineraryLink,
        message,
        req.userAuth.firstName,
        req.userAuth.email
      ),
      type: "proposal_itinerary_share_email",
      branch: query.branch,
    });
    const emailTemplate = {
      from: req.userAuth.email,
      to: cc[0],
      cc: cc,
      subject: "Your Trip Quotation is Ready!",
      html,
    };
    sendEmail(emailTemplate, req.userAuth._id, req);
    res
      .status(200)
      .json({ success: true, message: "Email send successfully !" });
  }
);

export const getProposalItineraryPDF = asyncHandler(async (req, res) => {
  const { queryId, proposalId } = req.params;
  if (!queryId || !proposalId) {
    throw new Error("Query id and ProposalId is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const { hidePrice } = req.body;
  const query = await Query.findById(queryId)
    .populate({
      path: "user",
      model: "User",
      select: "firstName lastName email mobile",
    })
    .lean();
  if (!query) {
    throw new Error("Query not found !");
  }
  const proposal = query.proposals.find(
    ({ _id }) => _id.toString() === proposalId
  );
  if (!proposal) {
    throw new Error("Proposal not found !");
  }
  const itinerary = proposal.itinerary;
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }

  const OrganisationSetting = await req.getTenantModel(
    "OrganisationSetting",
    organisationSettingsSchema
  );
  const DefaultSetting = await req.getTenantModel(
    "DefaultSetting",
    defaultSettingsSchema
  );

  const orgSettings = await OrganisationSetting.findOne({ branch: query.branch }).lean();
  const defSettings = await DefaultSetting.findOne({ branch: query.branch }).lean();

  const companyDetails = {
    companyName: orgSettings?.name || "Tripocio",
    companyLogo: defSettings?.itineraryLogo || "/uploads/defaultLogo.png",
    companyAddress: orgSettings?.address || "Not Provided",
    companyEmail: orgSettings?.email || "Not Provided",
    companyPhone: orgSettings?.mobile || "Not Provided",
    companyGst: orgSettings?.gstn || "",
  };

  const dayWiseBuildItems = formateDayWiseBuildItems(itinerary.build);
  const html = await ejs.renderFile(
    path.join(process.cwd(), "views", "itinerary-public.ejs"),
    {
      itineraryDetails: { ...itinerary, user: query.user },
      dayWiseBuildItems,
      companyDetails,
      hidePrice: hidePrice ? true : false,
      customerDetails: query,
    }
  );

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.setContent(html, { waitUntil: "networkidle0" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    preferCSSPageSize: true,
    margin: {
      top: "10mm",
      right: "10mm",
      bottom: "10mm",
      left: "10mm",
    },
    printBackground: true,
  });

  await browser.close();
  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": 'attachment; filename="itinerary.pdf"',
  });
  res.send(pdfBuffer);
});
