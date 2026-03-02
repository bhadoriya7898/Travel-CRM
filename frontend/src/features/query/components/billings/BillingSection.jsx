import { useEffect, useMemo, useState } from "react";
import { getTotal } from "../../../../utils/OtherUtils";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";
import formatDate from "../../../../utils/formateDate";
import SchedulePayment from "./SchedulePayment";
import Button from "../../../../components/ui/Button";
import TableLayout from "../../../../layout/TableLayout";
import InvoiceModal from "../../../../components/InvoiceModal";
import SendPaymentPlanToMail from "./SendPaymentPlanToMail";
import SendPaymentLink from "./SendPaymentLink";
import { RiEditLine } from "react-icons/ri";
import { AiOutlineDelete } from "react-icons/ai";

const categories = [
  "accommodation",
  "activity",
  "flight",
  "insurance",
  "transport",
];
const BillingSection = ({ queryDetails, refetchQueryDetails }) => {
  const [schedulePayment, setSchedulePayment] = useState(false);
  const [sendPaymentLink, setSendPaymentLink] = useState(false);
  const [selectedBilling, setSelectedBilling] = useState(null);
  const [sendPaymentPlanToMail, setSendPaymentPlanToMail] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const billings = useMemo(
    () => queryDetails?.billings || [],
    [queryDetails?.billings]
  );

  const postSalesSupplier = useMemo(
    () => queryDetails?.postSalesSupplier || {},
    [queryDetails?.postSalesSupplier]
  );

  const confirmedItinerary = useMemo(
    () => queryDetails?.proposals?.find((obj) => obj.confirmed)?.itinerary,
    [queryDetails]
  );

  const {
    totalAmount,
    taxAmount,
    receivedAmount,
    supplierAmount,
    supplierReceived,
  } = useMemo(() => {
    const finalPrice = confirmedItinerary?.priceDetails?.finalPrice || 0;
    const totalTax = confirmedItinerary?.priceDetails?.totalTax || 0;

    const received = billings.reduce(
      (acc, obj) => (obj.status === "paid" ? acc + (obj.amount || 0) : acc),
      0
    );

    const supplierTotal = categories.reduce((acc, category) => {
      const items = postSalesSupplier[category] || [];
      return acc + items.reduce((sum, item) => sum + (item.amount || 0), 0);
    }, 0);

    const supplierRecv = categories.reduce((acc, category) => {
      const items = postSalesSupplier[category] || [];
      return (
        acc +
        items.reduce((sum, item) => {
          const payments = item.supplierPayments || [];
          return sum + payments.reduce((pSum, p) => pSum + (p.amount || 0), 0);
        }, 0)
      );
    }, 0);

    return {
      totalAmount: Math.round(finalPrice),
      taxAmount: Math.round(totalTax),
      receivedAmount: Math.round(received),
      supplierAmount: Math.round(supplierTotal),
      supplierReceived: Math.round(supplierRecv),
    };
  }, [confirmedItinerary, billings, postSalesSupplier]);

  const pendingAmount = Math.max(totalAmount - receivedAmount, 0);
  const supplierPending = Math.max(supplierAmount - supplierReceived, 0);

  const generateInvoiceId = () => {
    return Math.floor(1000000 + Math.random() * 9000000).toString();
  };

  const buildInvoiceData = () => {
    const itinerary = queryDetails?.proposals?.find(
      (obj) => obj.confirmed
    )?.itinerary;
    if (!itinerary) return null;
    const { pricing, priceDetails } = itinerary;

    const extraMarkup = priceDetails?.extraMarkup || 0;
    const items = [];

    // Calculate absolute network denominator to distribute ExtraMarkup proportionally
    const globalTotalNet = pricing?.reduce(
      (acc, categoryBuild) => acc + (categoryBuild.price?.totalNet || 0), 0
    ) || 1;

    pricing?.forEach(({ category, price, itemList }) => {
      if (!price || !category) return;

      const quantity = itemList?.length || 1;
      const itemNet = price.totalNet || 0;
      const itemCategoryMarkup = price.totalMarkupValue || 0;

      // Proportional Weighting Mechanism
      const itemWeight = itemNet / globalTotalNet;
      const itemExtraMarkup = extraMarkup * itemWeight;

      // Item absorbs its net cost PLUS category markup PLUS its proportional share of extra markup
      const itemInvoiceAmount = itemNet + itemCategoryMarkup + itemExtraMarkup;

      const ratePerQuantity = Math.round(itemInvoiceAmount / quantity);
      const roundedAmount = ratePerQuantity * quantity;

      items.push({
        description: category.charAt(0).toUpperCase() + category.slice(1),
        quantity,
        rate: ratePerQuantity,
        amount: roundedAmount,
      });
    });

    let subtotal = items.reduce((sum, i) => sum + i.amount, 0);

    const taxAmount = Math.round(priceDetails?.totalTax || 0);
    const discountAmount = Math.round(priceDetails?.totalDiscount || 0);
    const totalAmountInv = Math.round(priceDetails?.finalPrice || 0);

    // FIX ROUNDING DIFFERENCE AGAINST THE TRUE PROPOSAL FINAL PRICE
    const calculatedTotal = subtotal - discountAmount + taxAmount;
    const difference = totalAmountInv - calculatedTotal;

    if (difference !== 0 && items.length > 0) {
      const lastItem = items[items.length - 1];

      lastItem.amount += difference;

      // IMPORTANT: Recalculate rate from new amount
      lastItem.rate = Math.round(lastItem.amount / lastItem.quantity);

      subtotal += difference;
    }


    const invoiceNo = generateInvoiceId();

    return {
      branchId: queryDetails?.branch?._id || queryDetails?.branch || null,
      buyerName: queryDetails?.customerName || "Buyer",
      buyerAddress: queryDetails?.customerAddress || "",
      invoiceNo,
      invoiceDate: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      items,
      subtotal,
      taxAmount,
      discountAmount,
      totalAmount: totalAmountInv,
      receivedAmount,
      pendingAmount
    };
  };

  const deletePayment = async (billingId) => {
    const payload = {
      _id: queryDetails?._id,
      billingId: billingId,
    };

    try {
      const res = await axiosInstance.post(
        `query/delete/schedule-payment`,
        payload
      );

      toast.success(res.data.message);
      refetchQueryDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const generateReceipt = async (billingId) => {
    try {
      const res = await axiosInstance.get(
        `/payments/get/receipt?queryId=${queryDetails._id}&billingId=${billingId}`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(
        new Blob([res.data], { type: "application/pdf" })
      );

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `receipt_${queryDetails._id}_${billingId}.pdf`
      );
      document.body.appendChild(link);
      link.click();

      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading receipt:", error);
    }
  };

  const dataColumns = [
    {
      style: "bg-slate-100",
      label: "Total Amount",
      count: totalAmount,
    },
    {
      style: "bg-slate-50",
      label: "Total Tax",
      count: taxAmount,
    },
    {
      style: "bg-emerald-50",
      label: "Received",
      count: receivedAmount,
    },
    {
      style: "bg-amber-50",
      label: "Pending",
      count: pendingAmount,
    },
    {
      style: "bg-indigo-50",
      label: "Gross Profit",
      count: totalAmount - supplierAmount,
    },
    {
      style: "bg-orange-50",
      label: "Supplier Amount",
      count: supplierAmount,
    },
    {
      style: "bg-teal-50",
      label: "Supplier Received",
      count: supplierReceived,
    },
    {
      style: "bg-zinc-100",
      label: "Supplier Pending",
      count: supplierPending,
    },
  ];

  const tbColumns = [
    { key: "paymentId", label: "Payment ID" },
    { key: "transactionId", label: "Trans. ID" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Amount", align: "right", isNumeric: true },
    { key: "paymentDate", label: "Payment Date" },
    { key: "status", label: "Status" },
    { key: "convenienceFee", label: "Convenience Fee", align: "right", isNumeric: true },
    { key: "receipt", label: "Receipt", align: "center" },
    { key: "action", label: "Action", align: "center", width: "220px", minWidth: "220px" },
  ];

  useEffect(() => {
    let hasPaid = false;
    if (billings && billings.length > 0) {
      for (const bill of billings) {
        if (bill.status === "paid" || bill.status === "scheduled") {
          hasPaid = true;
          break;
        }
      }
    }
    setIsPaid(hasPaid);
  }, [billings]);

  return (
    <div className="w-full flex flex-col gap-[20px] min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
        <h2 className="font-outfit font-semibold text-xl text-text-primary">
          Billing
        </h2>
        <Button
          onClick={() => setSendPaymentPlanToMail(true)}
          className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium justify-center"
        >
          Send Payment Plan To Mail
        </Button>
      </div>

      {/* Payment title row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0 mt-2 sm:mt-0">
        <h3 className="font-outfit font-semibold text-lg text-text-primary">
          Payments ({billings.length})
        </h3>
        {pendingAmount > 0 && (
          <Button
            onClick={() => {
              setSchedulePayment(true);
              setSelectedBilling({ amount: pendingAmount });
            }}
            className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium justify-center"
          >
            Schedule Payment
          </Button>
        )}
      </div>

      {/* Summary cards */}
      <div className="w-full rounded-2xl border border-border-color bg-white p-4 min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          {dataColumns.map((data) => (
            <div
              key={data.label}
              className={`w-full min-w-0 rounded-xl px-3 py-2.5 flex flex-col items-start justify-center ${data.style}`}
            >
              <span className="text-xs font-medium text-text-secondary uppercase tracking-wide truncate w-full">
                {data.label}
              </span>
              <span className="mt-1 text-base sm:text-lg font-semibold font-outfit text-text-primary truncate w-full">
                ₹{data.count ?? 0}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Table + invoice */}
      <div className="w-full overflow-x-auto rounded-xl">
        <TableLayout columns={tbColumns} >

          {billings.map((row) => (
            <tr key={row._id} className="h-10">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className={`text-sm text-text-primary align-middle px-3 py-2 whitespace-nowrap ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'} ${col.className || ''}`}
                >
                  {col.key === "status" ? (
                    row.status && (
                      <Button
                        className={`!py-1 px-2 text-xs rounded-full ${row.status === "paid" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"} capitalize`}
                      >
                        {row.status}
                      </Button>
                    )
                  ) : col.key === "paymentDate" ? (
                    <span>{formatDate(row.paymentDate)}</span>
                  ) : col.key === "receipt" && row.status === "paid" ? (
                    <button
                      type="button"
                      onClick={() => generateReceipt(row._id)}
                      className="text-primary underline text-xs font-medium"
                    >
                      Download
                    </button>
                  ) : col.key === "action" ? (
                    row.status ? (
                      <div className="flex flex-wrap items-center justify-center gap-2 min-w-0">
                        {row.status === "scheduled" && (
                          <Button
                            onClick={() => {
                              setSelectedBilling(row);
                              setSendPaymentLink(true);
                            }}
                            className="bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 whitespace-nowrap"
                          >
                            Send Link
                          </Button>
                        )}
                        {row.status !== "paid" && (
                          <Button
                            onClick={() => {
                              setSelectedBilling(row);
                              setSchedulePayment(true);
                            }}
                            className="bg-transparent border border-border-color rounded-md p-1 shrink-0"
                          >
                            <RiEditLine />
                          </Button>
                        )}
                        <Button
                          onClick={() => deletePayment(row._id)}
                          className="bg-transparent border border-border-color rounded-md p-1 shrink-0"
                        >
                          <AiOutlineDelete />
                        </Button>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </TableLayout>

        {isPaid && (
          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 w-full">
            <Button
              onClick={() => setInvoiceModalOpen(true)}
              className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium justify-center"
            >
              View Invoice
            </Button>
          </div>
        )}
      </div>

      {schedulePayment && (
        <SchedulePayment
          onChange={() => setSchedulePayment(false)}
          queryDetails={queryDetails}
          selectedBilling={selectedBilling}
          refetchQueryDetails={refetchQueryDetails}
          pendingAmount={totalAmount - receivedAmount}
        />
      )}
      {sendPaymentLink && (
        <SendPaymentLink
          onChange={() => setSendPaymentLink(false)}
          queryDetails={queryDetails}
          selectedBilling={selectedBilling}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}
      {sendPaymentPlanToMail && (
        <SendPaymentPlanToMail
          onChange={() => setSendPaymentPlanToMail(false)}
          queryDetails={queryDetails}
          selectedBilling={selectedBilling}
          refetchQueryDetails={refetchQueryDetails}
        />
      )}

      <InvoiceModal
        isOpen={invoiceModalOpen}
        onClose={() => setInvoiceModalOpen(false)}
        invoiceData={buildInvoiceData()}
      />
    </div>
  );
};

export default BillingSection;
