import ModalContainer from "./ui/ModalContainer";
import { toWord } from "../utils/OtherUtils";
import html2pdf from "html2pdf.js";
import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const InvoiceModal = ({ isOpen, onClose, invoiceData }) => {
  const [branchDetails, setBranchDetails] = useState(null);
  const [defaultSettings, setDefaultSettings] = useState(null);
  const [orgDetails, setOrgDetails] = useState(null);
  const [isLoadingSettings, setIsLoadingSettings] = useState(false);

  useEffect(() => {
    if (!isOpen || !invoiceData?.branchId) return;

    const fetchBranchConfig = async () => {
      setIsLoadingSettings(true);
      try {
        const [configRes, branchesRes, orgRes] = await Promise.all([
          axiosInstance.get("/default-settings/get"),
          axiosInstance.get("/branches/get"),
          axiosInstance.get("/organisation-settings/get"),
        ]);

        if (configRes.data?.defaultSettings) {
          const match = configRes.data.defaultSettings.find(
            (s) => s.branch?._id?.toString() === invoiceData.branchId?.toString() || s.branch?.toString() === invoiceData.branchId?.toString()
          );
          setDefaultSettings(match || null);
        }

        if (branchesRes.data?.branches) {
          const matchBranch = branchesRes.data.branches.find(
            (b) => b._id?.toString() === invoiceData.branchId?.toString()
          );
          setBranchDetails(matchBranch || null);
        }

        if (orgRes.data?.organisationSettings?.length > 0) {
          // Some setups have multiple organizations by branch, or just one root org
          const matchedOrg = orgRes.data.organisationSettings.find(
            (org) => org.branch?._id?.toString() === invoiceData.branchId?.toString()
          );
          setOrgDetails(matchedOrg || orgRes.data.organisationSettings[0]);
        }
      } catch (err) {
        console.error("Failed fetching dynamic invoice settings:", err);
      } finally {
        setIsLoadingSettings(false);
      }
    };

    fetchBranchConfig();
  }, [isOpen, invoiceData?.branchId]);
  if (!isOpen || !invoiceData) return null;

  const handleDownload = () => {
    const element = document.querySelector(".print-invoice");

    const opt = {
      margin: [10, 10, 10, 10], // top, left, bottom, right
      filename: `Invoice-${invoiceNo}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,   // not 3 (avoid over zoom)
        useCORS: true,
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
    };

    html2pdf().set(opt).from(element).save();
  };



  const {
    companyAddress,
    companyGst,
    companyEmail,
    buyerName,
    buyerAddress,
    invoiceNo,
    invoiceDate,
    items = [],
    subtotal = 0,
    taxAmount = 0,
    discountAmount = 0,
    totalAmount = 0,
    receivedAmount,
    pendingAmount
  } = invoiceData;

  return (
    <ModalContainer>
      <div className="print-invoice mx-auto max-w-[210mm] bg-white p-6">


        {/* Close Button (hidden in print) */}
        <div className="flex justify-end items-center gap-3 p-4 no-print">
          <button
            onClick={onClose}
            className="text-2xl bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition"
          >
            ×
          </button>

          <button
            onClick={handleDownload}
            className="bg-primary text-white px-4 py-2 rounded hover:opacity-90 transition"
          >
            Print
          </button>
        </div>


        {/* Company Header */}
        <div className="border border-black p-4 flex justify-between">
          <div>
            {(invoiceData?.companyLogo || defaultSettings?.itineraryLogo) ? (
              <img
                src={invoiceData?.companyLogo || defaultSettings?.itineraryLogo}
                alt="Company Logo"
                className="w-36 mb-2 object-contain max-h-16"
                crossOrigin="anonymous"
              />
            ) : (
              <h1 className="text-2xl font-bold mb-2">
                {invoiceData?.companyName || branchDetails?.name || orgDetails?.name || "Company Name"}
              </h1>
            )}
            <p className="max-w-[300px] text-sm text-gray-800">
              {branchDetails?.address || orgDetails?.address || invoiceData?.companyAddress}
            </p>
            <p className="text-sm text-gray-800">Email: {branchDetails?.email || orgDetails?.email || invoiceData?.companyEmail}</p>
            {(branchDetails?.mobile || orgDetails?.mobile || invoiceData?.companyPhone) && (
              <p className="text-sm text-gray-800">Phone: {branchDetails?.mobile || orgDetails?.mobile || invoiceData?.companyPhone}</p>
            )}
            <p className="text-sm text-gray-800">GSTIN: {branchDetails?.gstNumber || orgDetails?.gstn || invoiceData?.companyGst}</p>
          </div>

          <div className="text-right font-semibold">
            Original for Recipient
            {isLoadingSettings && <p className="text-xs text-gray-400 font-normal mt-2 no-print">Loading fresh details...</p>}
          </div>
        </div>

        {/* Invoice Title */}
        <div className="border-x border-b border-black text-center py-2 text-lg font-bold">
          TAX INVOICE
        </div>

        {/* Invoice Meta */}
        <div className="border-x border-b border-black grid grid-cols-2 p-3">
          <p><b>Invoice No:</b> {invoiceNo}</p>
          <p><b>Invoice Date:</b> {invoiceDate}</p>
        </div>

        {/* Bill To */}
        <div className="border-x border-b border-black p-3">
          <p className="font-semibold">Bill To:</p>
          <p>{buyerName}</p>
          <p>{buyerAddress}</p>
        </div>

        {/* Items Table */}
        <table className="w-full border-collapse border border-black">
          <thead>
            <tr>
              <th className="border border-black p-2">S.No</th>
              <th className="border border-black p-2">Description</th>
              <th className="border border-black p-2 text-right">Qty</th>
              <th className="border border-black p-2 text-right">Rate (₹)</th>
              <th className="border border-black p-2 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx}>
                <td className="border border-black p-2 text-center">{idx + 1}</td>
                <td className="border border-black p-2">{item.description}</td>
                <td className="border border-black p-2 text-right">{item.quantity}</td>
                <td className="border border-black p-2 text-right">
                  {Number(item.rate).toLocaleString("en-IN")}
                </td>
                <td className="border border-black p-2 text-right">
                  {Number(item.amount).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* GST Summary */}
        <div className="border-x border-b border-black p-4 text-right space-y-1">
          <p><b>Subtotal:</b> ₹ {Number(subtotal).toLocaleString("en-IN")}</p>
          <p><b>Tax:</b> ₹ {Number(taxAmount).toLocaleString("en-IN")}</p>
          <p><b>Discount:</b> ₹ {Number(discountAmount).toLocaleString("en-IN")}</p>
          <p className="text-lg font-bold">
            Total Amount After Tax: ₹ {Number(totalAmount).toLocaleString("en-IN")}
          </p>
          {(receivedAmount !== undefined && pendingAmount !== undefined) && (
            <div className="mt-3 pt-3 border-t border-gray-300">
              <p className="text-green-700 font-bold">
                Paid Amount: ₹ {Number(receivedAmount).toLocaleString("en-IN")}
              </p>
              <p className="text-red-700 font-bold">
                Due Amount: ₹ {Number(pendingAmount).toLocaleString("en-IN")}
              </p>
            </div>
          )}
        </div>

        {/* Amount in Words */}
        <div className="border-x border-b border-black p-3">
          <b>Amount in Words (Remaining):</b> {toWord(pendingAmount !== undefined ? pendingAmount : totalAmount)}
        </div>

        {/* Footer Section */}
        <div className="border border-black p-4 grid grid-cols-2">
          <div>
            <p className="font-semibold">Terms & Conditions</p>
            <ul className="list-disc ml-5 text-xs mt-2">
              <li>This is a computer generated invoice.</li>
              <li>No signature & stamp required.</li>
              <li>Subject to jurisdiction.</li>
            </ul>
          </div>

          <div className="text-right">
            <p className="font-semibold">For {invoiceData?.companyName || branchDetails?.name || orgDetails?.name || "Company"}</p>
            <br /><br /><br />
            <p>Authorised Signatory</p>
          </div>
        </div>

      </div>
    </ModalContainer>
  );
};

export default InvoiceModal;
