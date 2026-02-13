// export const generatePaymentReceiptBuffer = ({
//   transactionId,
//   amount,
//   currency,
//   email,
//   phone,
//   clientName,
//   paymentDate,
//   queryId,
// }) => {
//   return new Promise((resolve, reject) => {
//     try {
//       const logoPath = "../assets/logo.png";
//       const doc = new PDFKit({ size: "A4", margin: 50 });
//       const chunks = [];

//       doc.on("data", (chunk) => chunks.push(chunk));
//       doc.on("end", () => resolve(Buffer.concat(chunks)));

//       if (logoPath) {
//         doc.image(logoPath, 50, 40, { width: 120 });
//       }

//       doc
//         .font("Helvetica-Bold")
//         .fontSize(22)
//         .fillColor("#333333")
//         .text("Payment Receipt", { align: "center", underline: true });

//       doc.moveDown(2);

//       doc
//         .strokeColor("#cccccc")
//         .lineWidth(1)
//         .moveTo(doc.page.margins.left, doc.y)
//         .lineTo(doc.page.width - doc.page.margins.right, doc.y)
//         .stroke();

//       doc.moveDown();

//       const renderField = (label, value) => {
//         doc
//           .font("Helvetica-Bold")
//           .fontSize(12)
//           .fillColor("#000000")
//           .text(`${label}: `, { continued: true });
//         doc
//           .font("Helvetica")
//           .fillColor("#555555")
//           .text(value || "N/A");
//       };

//       renderField("Transaction ID", transactionId);
//       renderField("Query ID", queryId);
//       renderField(
//         "Payment Date",
//         new Date(paymentDate).toLocaleString(undefined, {
//           dateStyle: "medium",
//           timeStyle: "short",
//         })
//       );

//       doc.moveDown();

//       renderField(
//         "Amount Paid",
//         `${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`
//       );
//       renderField("Client Name", clientName);
//       renderField("Email", email);
//       renderField("Phone", phone);

//       doc.moveDown(2);

//       doc
//         .font("Helvetica-Oblique")
//         .fontSize(11)
//         .fillColor("#333333")
//         .text(
//           "Thank you for your payment! If you have any questions, please contact support.",
//           {
//             align: "center",
//           }
//         );

//       doc.end();
//     } catch (err) {
//       reject(err);
//     }
//   });
// };
import path from "path";
import PDFKit from "pdfkit";
import { fileURLToPath } from "url";
import { sendEmail } from "../utils/sendEmail.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generatePaymentReceiptBuffer = async ({
  transactionId,
  amount,
  currency,
  email,
  phone,
  clientName,
  paymentDate,
  queryId,
  companyWebsite = "www.example.com",
  companySupportEmail = "support@example.com",
}) => {
  return new Promise(async (resolve, reject) => {
    try {
      const logoPath = path.resolve(__dirname, "../assets/logo.png");
      const doc = new PDFKit({ size: "A4", margin: 50, bufferPages: true });
      const chunks = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));

      const primaryColor = "#4a90e2";
      const textColor = "#333";

      // Draw the logo first at top-left
      if (logoPath) {
        doc.image(logoPath, 50, 40, { width: 120 });
      }

      // Draw a rectangle starting below the logo bottom (logo top 40 + height ~ say 60)
      const headerRectY = 110; // Adjust depending on logo height + margin
      doc.save().rect(50, headerRectY, 500, 70).fill(primaryColor).restore();

      // Draw the header text inside the header rectangle area, centered horizontally
      doc
        .fillColor("white")
        .font("Helvetica-Bold")
        .fontSize(26)
        .text("Payment Receipt", 50, headerRectY + 20, {
          align: "center",
          width: 500,
        });
      doc.moveDown(4);

      doc
        .moveTo(50, 110)
        .lineTo(550, 110)
        .lineWidth(1)
        .strokeColor("#e0e0e0")
        .stroke();

      doc.moveDown(2);

      doc
        .save()
        .rect(50, doc.y, 500, 160)
        .fillOpacity(0.05)
        .fill(primaryColor)
        .restore();

      const startY = doc.y + 10;
      const labelX = 60;
      const valueX = 200;

      const addField = (label, value, y) => {
        doc
          .font("Helvetica-Bold")
          .fontSize(12)
          .fillColor(primaryColor)
          .text(label, labelX, y);
        doc
          .font("Helvetica")
          .fillColor(textColor)
          .text(value || "N/A", valueX, y);
      };

      addField("Transaction ID", transactionId, startY);
      addField("Query ID", queryId, startY + 20);
      addField(
        "Payment Date",
        new Date(paymentDate).toLocaleString(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }),
        startY + 40
      );
      addField(
        "Amount Paid",
        `${amount.toFixed(2)} ${currency.toUpperCase()}`,
        startY + 60
      );
      addField("Client Name", clientName, startY + 80);
      addField("Email", email, startY + 100);
      addField("Phone", phone, startY + 120);

      doc.moveDown(11);

      doc
        .fontSize(10)
        .fillColor("#777777")
        .text(`For support: ${companySupportEmail}`, 50, 700, {
          align: "left",
        });
      doc
        .fontSize(10)
        .fillColor("#777777")
        .text(`Website: ${companyWebsite}`, 50, 715, { align: "left" });

      doc
        .font("Helvetica-Oblique")
        .fillColor(primaryColor)
        .fontSize(14)
        .text(
          "Thank you for your payment! If you have any questions, please contact support.",
          50,
          650,
          { width: 500, align: "center" }
        );

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

export const sendReceiptByEmail = async (
  paymentLinkPayload,
  paymentLink,
  queryDoc,
  req
) => {
  try {
    const bufferPDF = await generatePaymentReceiptBuffer({
      transactionId: paymentLinkPayload.id,
      amount: paymentLink.amount,
      currency: paymentLink.currency,
      email: queryDoc.email,
      phone: queryDoc.mobile,
      clientName: `${queryDoc.firstName} ${queryDoc.lastName}`,
      paymentDate: new Date().toLocaleString("en-US"),
      queryId: queryDoc._id,
    });

    const message = {
      to: queryDoc.email,
      subject: "Payment Receipt for your tour package",
      text: "If you have any questions. Please contact support.",
      attachments: [
        {
          filename: `Receipt_PDF`,
          content: bufferPDF,
          contentType: "application/pdf",
        },
      ],
    };
    sendEmail(message, queryDoc.user, req);
  } catch (error) {
    console.log("Error generating reciept :", error);
  }
};
