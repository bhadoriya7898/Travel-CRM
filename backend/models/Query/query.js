import mongoose, { Schema } from "mongoose";
import { itinerarySchema } from "../Itinerary/itinerary.js";

const guestSchema = new Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  dateOfBirth: {
    type: String,
    required: true,
  },
  marriageAnniversary: {
    type: String,
    default: "",
  },
  documents: {
    type: {},
    default: {},
  },
});

const proposalSchema = new Schema({
  itinerary: {
    type: itinerarySchema,
    default: {},
  },
  confirmed: {
    type: Boolean,
    default: false,
  },
});

const billingSchema = new Schema({
  paymentId: {
    type: String,
  },
  transactionId: {
    type: String,
  },
  type: {
    type: String,
  },
  amount: {
    type: Number,
  },
  paymentDate: {
    type: String,
  },
  status: {
    type: String,
  },
  convenienceFees: {
    type: Number,
  },
  receipt: {
    type: String,
  },
  remark: {
    type: String,
  },
  paymentLink: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PaymentLink",
  },
});

const notesSchema = new Schema({
  text: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Types.ObjectId,
    // required: true,
  },
});

const postSalesSupplier = new Schema({
  accommodation: {
    type: [],
    default: [],
  },
  activity: {
    type: [],
    default: [],
  },
  transport: {
    type: [],
    default: [],
  },
  flight: {
    type: [],
    default: [],
  },
  insurance: {
    type: [],
    default: [],
  },
});

const voucherSchema = new Schema(
  {
    count: {
      type: Number,
      default: 100000,
    },
    title: {
      type: String,
      required: true,
    },
    confirmationNo: {
      type: Number,
      required: true,
    },
    supplier: {
      type: {},
      required: true,
    },
    hotel: {
      type: {},
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    leadPaxName: {
      type: String,
      required: true,
    },
    checkInDate: {
      type: String,
      required: true,
    },
    checkOutDate: {
      type: String,
      required: true,
    },
    nights: {
      type: Number,
      required: true,
    },
    totalRooms: {
      type: Number,
    },
    roomType: {
      type: String,
    },
    noOfPax: {
      type: Number,
    },
    transferMode: {
      type: String,
    },
    mealPlan: {
      type: String,
    },
    remarks: {
      type: String,
    },
    inclusions: {
      type: String,
    },
    terms: {
      type: String,
    },
    transports: {
      type: [{}],
    },
  },
  {
    timestamps: true,
  }
);

export const querySchema = new Schema(
  {
    count: {
      type: Number,
      default: 100000,
    },
    type: {
      type: String,
      enum: ["client", "agent", "corporate"],
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    notes: {
      type: [notesSchema],
      default: [],
    },
    status: {
      type: String,
      enum: [
        "new",
        "active",
        "no_connect",
        "hot_lead",
        "proposal_sent",
        "follow_up",
        "confirmed",
        "cancelled",
        "invalid",
        "future_plan",
      ],
      default: "new",
    },
    billings: [billingSchema],
    proposals: [proposalSchema],
    mails: {
      type: [mongoose.Types.ObjectId],
      ref: "Email",
      default: [],
    },
    followups: {
      type: [mongoose.Types.ObjectId],
      ref: "Followup",
      default: [],
    },
    postSalesSupplier: {
      type: postSalesSupplier,
    },
    suppliersCommunication: {
      type: [],
      default: [],
    },
    guestDetails: {
      type: [guestSchema],
      default: [],
    },
    vouchers: {
      type: [voucherSchema],
      default: [],
    },
    mobile: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    companyName: {
      type: String,
    },
    gst: {
      type: String,
    },
    destination: {
      type: String,
      required: true,
    },
    fromDate: {
      type: String,
      required: true,
    },
    toDate: {
      type: String,
      required: true,
    },
    adult: {
      type: Number,
      required: true,
    },
    child: {
      type: Number,
      default: 0,
    },
    infant: {
      type: Number,
      default: 0,
    },
    leadSource: {
      type: mongoose.Types.ObjectId,
      ref: "LeadSource",
      required: true,
    },
    priority: {
      type: String,
      enum: ["general", "hot"],
      default: "general",
      required: true,
    },
    assignTo: [{ type: mongoose.Types.ObjectId, ref: "User", required: true }],
    client: {
      type: mongoose.Types.ObjectId,
      refPath: "clientModel",
      // required: true,
    },
    clientModel: {
      type: String,
      enum: ["Client", "Agent", "Corporate"],
      // required: true,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
      required: true,
    },
    service: {
      type: String,
    },
    remark: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  }
);

export const Query = mongoose.model("Query", querySchema);
