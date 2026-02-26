import ejs from "ejs";
import asyncHandler from "express-async-handler";
import path from "path";
import puppeteer from "puppeteer";
import mongoose from "mongoose";
// import { Itinerary } from "../../models/Itinerary/itinerary.js";
import { itinerarySchema } from "../../models/Itinerary/itinerary.js";
import { userSchema } from "../../models/User/user.js";
import { defaultSettingsSchema } from "../../models/DefaultSettings/defaultSettings.js";
import { inclusionExclusionSchema } from "../../models/inclusionExclusion/inclusionExclusion.js";
import {
  createInitialBuild,
  getDefaultPackageTerms,
} from "../../services/itinerary/build/build.service.js";
import { organisationSettingsSchema } from "../../models/OrganisationSettings/organisationSettings.js";
import { formateDayWiseBuildItems } from "../../services/itinerary/itinerary/itinerary.service.js";
import { deleteOldImage, getImagePath } from "../../utils/getImagePath.js";
import { emailHtml, sendEmail } from "../../utils/sendEmail.js";
import { zodError } from "../../utils/zodError.js";
import { itineraryInitialValidator } from "../../validators/itinerary.validate.js";
import { ITINERARY_SHARE_EMAIL_BODY } from "../../constants/emailTemplate.constant.js";

export const createItinerary = asyncHandler(async (req, res, next) => {
  const result = itineraryInitialValidator.safeParse(req.body);
  if (!result.success) {
    next(zodError("Initial Itinerary validation failed !", result.error));
  }
  const startDate = result.data.startDate;
  const endDate = result.data.endDate;

  const initialBuild = createInitialBuild(startDate, endDate);

  const DefaultSetting = await req.getTenantModel("DefaultSetting", defaultSettingsSchema);
  const InclusionExclusion = await req.getTenantModel("InclusionExclusion", inclusionExclusionSchema);

  const packageTerms = await getDefaultPackageTerms(result.data.branch, DefaultSetting, InclusionExclusion);

  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const itinerary = await Itinerary.create({
    ...result.data,
    packageTerms,
    build: initialBuild,
    user: req?.userAuth?._id,
  });

  res.status(201).json({
    success: true,
    message: "Itinerary created successfully !",
    itinerary,
  });
});

export const getItinerary = asyncHandler(async (req, res) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const User = await req.getTenantModel("User", userSchema);

  if (req?.userAuth?.userType === "admin") {
    const itineraries = await Itinerary.find().populate({
      path: "user",
      model: User,
      select: "_id role firstName lastName branch",
    });
    res.json({
      success: true,
      message: "Itineraries fetched successfully !",
      itineraries,
    });
  } else {
    const branch = req?.userAuth.branch;
    const currentUserId = req?.userAuth._id;

    if (!branch) {
      throw new Error("Branch is required !");
    }

    const allowedRoleIds = req.allowedRoles.map((role) => role._id.toString());

    const itineraries = await Itinerary.find({
      branch,
      $or: [{ user: currentUserId }, { "user.role": { $in: allowedRoleIds } }],
    })
      .populate({
        path: "user",
        match: { role: { $in: allowedRoleIds } },
        select: "_id role firstName lastName branch",
        model: User
      })
      .exec();

    res.json({
      success: true,
      message: "Itineraries fetched successfully !",
      itineraries,
    });
  }
});

export const getItinerariesByBranch = asyncHandler(async (req, res) => {
  const { branchId } = req.params;
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const User = await req.getTenantModel("User", userSchema);

  const itineraries = await Itinerary.find({ branch: branchId }).populate({
    path: "user",
    model: User,
    select: "_id role firstName lastName branch",
  });
  res.json({
    success: true,
    message: "Itieneraries fetched successfully !",
    itineraries,
  });
});

export const getItineraryById = asyncHandler(async (req, res) => {
  const { itineraryId } = req.params;

  try {
    const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

    const User = await req.getTenantModel("User", userSchema);

    const itinerary = await Itinerary.findById(itineraryId)
      .populate({
        path: "user",
        model: User,
        select: "firstName lastName mobile email",
      })
      .lean();


    if (!itinerary) {
      throw new Error("Itinerary not found !");
    }
    res.json({
      success: true,
      message: "Itinerary fetched successfully !",
      itinerary,
    });
  } catch (error) {
    console.error("Error in getItineraryById:", error);
    throw error;
  }
});

export const updateItinerary = asyncHandler(async (req, res, next) => {
  const { itineraryId } = req.params;
  const { state } = req.query;
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  if (state === "initial") {
    const itinerary = await Itinerary.findByIdAndUpdate(itineraryId, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(201).json({
      success: true,
      message: "Itinerary updated successfully !",
      itinerary,
    });
  } else if (state === "build") {
    const { _id } = req.body;
    const itinerary = await Itinerary.findById(itineraryId);
    itinerary.build = itinerary.build.map((build) =>
      build._id.toString() === _id ? { ...build, ...req.body.build } : build
    );
    await itinerary.save();
    res.status(201).json({
      success: true,
      message: "Itinerary build updated successfully !",
      itinerary,
    });
  } else if (state === "pricing") {
    const { _id } = req.body;
    const itinerary = await Itinerary.findById(itineraryId);
    itinerary.pricing = itinerary.pricing.map((price) =>
      price._id === _id ? { ...price, ...req.body.pricing } : price
    );
    await itinerary.save();
    res.status(201).json({
      success: true,
      message: "Itinerary pricing updated successfully !",
      itinerary,
    });
  } else {
    next(new Error("Incorrect state value !"));
  }
});

export const editItineraryCoverImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new Error("Cover image is required !");
  }
  const imgUrl = getImagePath(req.file.filename);
  const { _id } = req.body;
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const itineraryExist = await Itinerary.findById(_id);
  if (!itineraryExist) {
    throw new Error("Itinerary not found !");
  }
  if (itineraryExist.coverImage) {
    //! Delete old image :
    const imgArr = itineraryExist.coverImage.split("/");
    const oldImgName = imgArr[imgArr.length - 1];
    deleteOldImage(oldImgName);
  }
  const itinerary = await Itinerary.findByIdAndUpdate(
    _id,
    {
      coverImage: imgUrl,
    },
    { new: true, runValidators: true }
  );
  res.status(201).json({
    success: true,
    message: "Cover image uploaded successfully !",
    itinerary,
  });
});

export const editBuildImages = asyncHandler(async (req, res) => {
  const { itineraryId } = req.params;
  const { _id, category } = req.body;
  if (!req.file) {
    throw new Error("Image is required !");
  }
  const imgUrl = getImagePath(req.file.filename);
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  for (const day of itinerary.build) {
    if (Array.isArray(day[category])) {
      const item = day[category].find((item) => item._id.toString() === _id);
      if (item) {
        item.image = imgUrl;
        await itinerary.save();
        return res.status(201).json({
          success: true,
          message: "Image updated successfully !",
          item,
        });
      }
    }
  }
  throw new Error("Image updation failed !");
});

export const getItineraryPublicLink = asyncHandler(async (req, res) => {
  const { token } = req.params;
  // TODO: Implement proper tenant resolution for public links.
  // For now using default connection model to avoid ReferenceError,
  // knowing this might not find itineraries in tenant DBs.
  const ItineraryModel = mongoose.models.Itinerary || mongoose.model("Itinerary", itinerarySchema);


  if (!token) {
    throw new Error("Missing token");
  }
  // Try to use getTenantModel if available, else fall back?
  // For now I'll presume I'll fix the route to include tenantResolver (but that needs context).

  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  // ... rest of code

  const itineraryDetails = await ItineraryModel.findOne({ token })
    .populate({
      path: "user",
      //      model: "User", // This needs to be dynamic too
      model: "User",
      select: "-password",
    })
    .lean();

  if (!itineraryDetails) {
    throw new Error("Itinerary not found !");
  }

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

    // Using itineraryDetails.branch to find the settings, assuming `branch` is available.
    if (itineraryDetails.branch) {
      const orgSettings = await OrganisationSetting.findOne({ branch: itineraryDetails.branch }).lean();
      const defSettings = await DefaultSetting.findOne({ branch: itineraryDetails.branch }).lean();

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

  const dayWiseBuildItems = formateDayWiseBuildItems(itineraryDetails.build);

  res.render("itinerary-public", {
    itineraryDetails,
    companyDetails,
    dayWiseBuildItems,
  });
});

export const shareItineraryPrivately = asyncHandler(async (req, res) => {
  const { _id, cc, message } = req.body;
  if (!_id || !cc || !Array.isArray(cc) || cc.length === 0) {
    throw new Error("Itinerary id and cc is required.(cc must be an array)");
  }
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const itinerary = await Itinerary.findById(_id).lean();
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  const itineraryLink = `${process.env.SERVER_URI}/api/v1/itinerary/public/${itinerary.token}`;
  const html = await emailHtml({
    body: ITINERARY_SHARE_EMAIL_BODY(
      itineraryLink,
      message,
      req.userAuth.firstName,
      req.userAuth.email
    ),
    type: "itinerary_share_email",
    branch: itinerary.branch,
  });
  const emailTemplate = {
    from: req.userAuth.email,
    to: cc[0],
    cc: cc,
    subject: "Your Trip Quotation is Ready!",
    html,
  };
  sendEmail(emailTemplate, req.userAuth._id, req);
  res.status(200).json({ success: true, message: "Email send successfully !" });
});

export const getItineraryPDF = asyncHandler(async (req, res) => {
  const { _id, hidePrice } = req.body;
  if (!_id) {
    throw new Error("Itinerary id not found !");
  }
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const User = await req.getTenantModel("User", userSchema);

  const itinerary = await Itinerary.findById(_id)
    .populate({
      path: "user",
      model: User,
      select: "-password",
    })
    .lean();

  if (!itinerary || !itinerary.token) {
    throw new Error("Itinerary or token not found !");
  }

  const OrganisationSetting = await req.getTenantModel(
    "OrganisationSetting",
    organisationSettingsSchema
  );

  const DefaultSetting = await req.getTenantModel(
    "DefaultSetting",
    defaultSettingsSchema
  );

  const orgSettings = await OrganisationSetting.findOne({ branch: itinerary.branch }).lean();
  const defSettings = await DefaultSetting.findOne({ branch: itinerary.branch }).lean();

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
      itineraryDetails: itinerary,
      dayWiseBuildItems,
      companyDetails,
      hidePrice: hidePrice ? true : false,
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

export const toggleLinkSharing = asyncHandler(async (req, res) => {
  const { _id } = req.body;
  if (!_id) {
    throw new Error("Id not found !");
  }
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const itinerary = await Itinerary.findById(_id); // Removed .lean() to allow save()
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  itinerary.linkSharing = !itinerary.linkSharing;
  await itinerary.save();
  res.status(201).json({
    success: true,
    message: `Link sharing ${itinerary.linkSharing ? "enabled" : "disabled"}`,
    linkSharing: itinerary.linkSharing,
  });
});

export const duplicateItinerary = asyncHandler(async (req, res) => {
  const { itineraryId } = req.body;
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const itinerary = await Itinerary.findById(itineraryId).select("-_id");
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  let newName = itinerary.itineraryName;
  if (!itinerary.duplicateCount || itinerary.duplicateCount === 0) {
    newName += " duplicate 1";
  } else {
    let arr = newName.split(" ");
    arr[arr.length - 1] = `${itinerary.duplicateCount + 1}`;
    newName = arr.join(" ");
  }

  const itineraryAlreadyExist = await Itinerary.findOne({
    itineraryName: newName,
  });
  if (itineraryAlreadyExist) {
    throw new Error("Itinerary already duplicated !");
  }
  const newItinerary = await Itinerary.create({
    ...itinerary.toObject(),
    itineraryName: newName,
    duplicateCount: itinerary.duplicateCount + 1,
  });

  itinerary.duplicateCount += 1;
  // We need to re-fetch or use the original doc (if not lean) to save. 
  // It was fetched with select("-_id"), so it might be a mongoose doc.
  // But wait, select("-_id") excludes _id? That makes it hard to update.
  // Actually the logic above uses `itinerary.save()`. 
  // But we need the original document WITH _id to update it.

  // Refetching original with ID to update it:
  const originalItinerary = await Itinerary.findById(itineraryId);
  if (originalItinerary) {
    originalItinerary.duplicateCount += 1;
    await originalItinerary.save();
  }

  res.status(201).json({
    success: true,
    message: "Itinerary duplicated successfully !",
    newItinerary,
  });
});

export const updateDayInfo = asyncHandler(async (req, res) => {
  const { itineraryId } = req.params;
  const { title, description, day } = req.body;
  if (!day) {
    throw new Error("Day is required !");
  }
  if (!itineraryId) {
    throw new Error("Itinerary id is required !");
  }
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  const dayBuildExist = itinerary.build.find(
    (dayBuild) => dayBuild.day === day
  );
  if (!dayBuildExist) {
    throw new Error("Please add some services in this day first.");
  }
  itinerary.build = itinerary.build.map((dayBuild) =>
    dayBuild.day === day
      ? {
        ...dayBuild,
        title: title ? title : dayBuild.title,
        description: description ? description : dayBuild.description,
      }
      : dayBuild
  );
  await itinerary.save();
  res.status(201).json({
    success: true,
    message: "Title and Description updated",
  });
});
