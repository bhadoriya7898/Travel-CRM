import ModalContainer from "./ui/ModalContainer";
import logo from "../assets/images/logo.png";
import { toWord } from "../utils/OtherUtils";

const InvoiceModal = ({ isOpen, onClose, invoiceData }) => {
  if (!isOpen) return null;
  const {
    companyAddress,
    companyGst,
    companyEmail,
    buyerName,
    buyerAddress,
    invoiceNo,
    invoiceDate,
    items,
    subtotal,
    taxAmount,
    discountAmount,
    totalAmount,
  } = invoiceData;
  console.log(invoiceData);

  return (
    <ModalContainer>
      <div className="bg-white p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <img src={logo} alt="" className="w-44" />
          <button
            onClick={onClose}
            className="text-gray-700 hover:text-gray-900 text-3xl bg-[#F2F3F7] px-3 cursor-pointer rounded-lg pb-1"
            aria-label="Close invoice modal"
          >
            &times;
          </button>
        </div>

        {/* Company Info */}
        <div className="mb-6 text-sm text-gray-600 text-center flex flex-col gap-5">
          <h1 className="text-3xl font-bold text-black">Billing</h1>
          <p>{companyAddress}</p>
          <p>GSTIN: {companyGst}</p>
          <p>Email: {companyEmail}</p>
        </div>

        {/* Buyer Info and Invoice Meta */}
        <div className="flex justify-between flex-wrap mb-8 text-sm text-gray-700">
          <div className="flex gap-2">
            <h3 className="font-semibold mb-1">Bill To:</h3>
            <p className="text-black font-semibold">{buyerName}</p>
            <p className="text-black font-semibold">{buyerAddress}</p>
          </div>
          <div className="flex gap-2">
            <span className="font-semibold">Invoice No: </span>
            <span className="font-semibold">{invoiceNo}</span>
          </div>
          <div>
            <span className="font-semibold">Date: </span>
            <span className="text-black font-semibold">{invoiceDate}</span>
          </div>
        </div>

        {/* Item Table */}
        <table className="w-full text-sm border border-gray-300 mb-6">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2 text-left">#</th>
              <th className="border border-gray-300 p-2 text-left">
                Description
              </th>
              <th className="border border-gray-300 p-2 text-right">
                Quantity
              </th>
              <th className="border border-gray-300 p-2 text-right">
                Rate (₹)
              </th>
              <th className="border border-gray-300 p-2 text-right">
                Amount (₹)
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ description, quantity, rate, amount }, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="border border-gray-300 p-2">{idx + 1}</td>
                <td className="border border-gray-300 p-2">{description}</td>
                <td className="border border-gray-300 p-2 text-right">
                  {quantity}
                </td>
                <td className="border border-gray-300 p-2 text-right">
                  {rate.toLocaleString()}
                </td>
                <td className="border border-gray-300 p-2 text-right">
                  {amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex items-center justify-between text-gray-700 text-sm">
          <p>
            <span className="font-semibold">Subtotal: </span>₹{" "}
            <span className="font-semibold text-black">
              {subtotal.toLocaleString()}
            </span>
          </p>
          <p>
            <span className="font-semibold">Tax: </span>₹{" "}
            <span className="font-semibold text-black">
              {taxAmount.toLocaleString()}
            </span>
          </p>
          <p>
            <span className="font-semibold">Discount: </span>₹{" "}
            <span className="font-semibold text-black">
              {discountAmount.toLocaleString()}
            </span>
          </p>
        </div>
        <div className="mt-5 text-3xl text-center font-bold">
          <span className="text-gray-600">Total: </span> ₹
          <span className="font-semibold text-black">
            {totalAmount.toLocaleString()}
          </span>
        </div>

        {/* Amount in Words */}
        <div className="mt-6 italic text-sm text-center text-gray-600">
          Amount Chargeable (in words): <br />
          <br />
          <b className="text-black font-semibold text-lg">
            {toWord(totalAmount)}
          </b>
        </div>

        {/* Terms */}
        <div className="flex flex-col items-center gap-5 mt-8 text-xs text-[#6F7074] whitespace-pre-line">
          <p>This is a computer generated invoice</p>
          <p>Thanks & Regards</p>
          <p className="flex justify-center">
            <img src={logo} alt="" className="w-32" />
          </p>
          <p>Authorized Signatory</p>
        </div>
      </div>
    </ModalContainer>
  );
};

export default InvoiceModal;
