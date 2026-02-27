import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineModeEdit } from "react-icons/md";
import { toast } from "react-toastify";
import TableLayout from "../../../../layout/TableLayout";
import axiosInstance from "../../../../utils/axiosInstance";
import { downloadReceipt } from "../../../../utils/extrectFileName";
import formatDate from "../../../../utils/formateDate";
import {
  accommodation as Accommodation,
  activity as Activity,
  flight as Flight,
  insurance as Insurance,
  transport as Transport,
} from "../../../../utils/ititneraryIcons";
import Button from "../../../ui/Button";
import FileDropper from "../../../ui/FilesDropper";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import Selector from "../../../ui/Selector";

const UpdatePayment = ({
  onChange,
  serviceDetails,
  refetchQueryDetails,
  queryDetails,
}) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { isSubmitting, errors },
  } = useForm();

  const tempAmount = watch("amount");

  const totalPaid = (serviceDetails?.item?.supplierPayments || []).reduce(
    (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
    0
  );

  const remainingAmount = Number(serviceDetails?.item?.amount || serviceDetails?.item?.net || 0) - totalPaid;

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      amount: Number(data?.amount),
      confirmationNo: Number(data?.confirmationNo),
      pending: Number(data?.pending),
      serviceId: serviceDetails?.item?._id,
      queryId: queryDetails?._id,
      service: serviceDetails?.service,
      // pending:true
    };
    console.log("Updated Payment Data:", payload);
    try {
      const res = await axiosInstance.post(
        "query/supplier-payments/update",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      toast.success(res?.data?.message);
      onChange();
      refetchQueryDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (tempAmount > remainingAmount) {
      toast.warn("Amount cannot be greater than remaining balance");
      setValue("amount", remainingAmount);
    } else {
      if (remainingAmount && tempAmount) {
        setValue("pending", remainingAmount - Number(tempAmount));
      }
    }
  }, [tempAmount, remainingAmount, setValue]);

  useEffect(() => {
    if (serviceDetails && typeof remainingAmount !== "undefined") {
      setValue("amount", remainingAmount > 0 ? remainingAmount : 0);
    }
    if (queryDetails) {
      setValue("confirmationNo", queryDetails.count);
    }
  }, [serviceDetails, queryDetails]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[30px] min-w-0"
      >
        <div className="flex flex-row justify-between items-center min-w-0">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Update Payment
          </h1>
          <Button onClick={() => onChange()}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full min-w-0">
          <InputBox
            label="Conf No"
            id="confirmationNo"
            register={register}
            type="number"
            placeholder="Enter Conf No"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Conf no is required !" }}
            errorMessage={errors?.confirmationNo?.message}
          />

          <InputBox
            label="Amount"
            id="amount"
            register={register}
            type="number"
            placeholder="Enter Amount"
            className="w-full"
            bg="bg-white"
            max={serviceDetails?.item?.amount}
            registerOptions={{
              required: "Amount is required !",
              valueAsNumber: true,
            }}
            errorMessage={errors?.amount?.message}
          />

          <Selector
            label="cancellation"
            control={control}
            id="cancellation"
            options={[
              { label: "No", value: false },
              { label: "Yes", value: true },
            ]}
            className="!w-full"
          />

          <span className="flex flex-row gap-[22px] w-full min-w-0">
            <InputBox
              label="Payment Date"
              id="paymentDate"
              register={register}
              type="date"
              bg="bg-white"
              className="!w-full"
              registerOptions={{ required: "Payment date is required !" }}
              errorMessage={errors?.paymentDate?.message}
            />
          </span>

          <InputBox
            label="Pending"
            id="pending"
            register={register}
            type="number"
            placeholder="Enter Pending Amount"
            className="w-full"
            bg="bg-white"
            isfrezz={true}
          />

          <FileDropper
            label="Payment Proof"
            setValue={setValue}
            title="Payment Proof"
            subtitle="Upload Payment Recipt"
            register={register}
            name="paymentProof"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px] min-w-0">
          <Button
            onClick={() => onChange()}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const PostSalesSupplierSection = ({ queryDetails, refetchQueryDetails }) => {
  const [updatePayment, setUpdatePayment] = useState(false);
  const [selectedService, setSelectedService] = useState({});

  const postSales = queryDetails?.postSalesSupplier;

  const hasData =
    postSales &&
    typeof postSales === "object" &&
    Object.values(postSales).some((val) => {
      if (Array.isArray(val)) return val.length > 0;
      if (typeof val === "object" && val !== null)
        return Object.keys(val).length > 0;
      return !!val;
    });

  const tbColumns = [
    { key: "name", label: "Supplier" },
    { key: "status", label: "Status" },
    { key: "payment", label: "Payment" },
    { key: "amount", label: "Amount" },
  ];
  const tb2Columns = [
    { key: "confirmationNo", label: "Conf No" },
    { key: "paymentProof", label: "Payment Proof" },
    { key: "amount", label: "Amount" },
    { key: "cancellation", label: "Cancellation" },
    { key: "paymentDate", label: "Payment Date" },
    { key: "pending", label: "Pending" },
  ];

  const ServiceCard = ({ title, icon: Icon, data, serviceType }) => {
    if (!data || data.length === 0) return null;

    return (
      <div className="flex flex-col gap-5 min-w-0 w-full mb-6 max-w-full">
        <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px] min-w-0">
          <Icon /> {title}
        </h3>

        {data.map((item) => {
          const totalPaid = (item?.supplierPayments || []).reduce(
            (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
            0
          );
          const needsPayment = totalPaid < Number(item?.amount || item?.net || 0);

          return (
            <div
              key={item._id}
              className="bg-secondery flex flex-col w-full rounded-2xl p-4 gap-4 min-w-0 overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 w-full min-w-0">
                <div className="flex flex-col min-w-0 flex-1">
                  <h1 className="font-outfit font-bold text-lg lg:text-[20px] truncate max-w-full">
                    {item?.name || "N/A"}
                  </h1>
                  <h3 className="text-sm text-text-secondary truncate">
                    {serviceType === "accommodation"
                      ? `${formatDate(item?.checkInDate)} - ${formatDate(item?.checkOutDate)}`
                      : serviceType === "activity" || serviceType === "flight" || serviceType === "transport"
                        ? `${formatDate(item?.date)} - ${item?.start || ''} To ${item?.end || ''}`
                        : `${formatDate(item?.date)}`}
                  </h3>
                </div>

                <div className="flex flex-row flex-wrap lg:flex-nowrap gap-3 min-w-0 max-w-full shrink-0">
                  <Button className="whitespace-nowrap shrink-0">Remark (0)</Button>
                  {needsPayment && (
                    <Button
                      onClick={() => {
                        setUpdatePayment(true);
                        setSelectedService({ service: serviceType, item });
                      }}
                      className="bg-primary text-white whitespace-nowrap shrink-0"
                    >
                      <MdOutlineModeEdit /> Update Payment
                    </Button>
                  )}
                </div>
              </div>

              {/* Main Info Table */}
              <div className="w-full min-w-0">
                <div className="w-full overflow-x-auto">
                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className="min-w-[750px] w-full"
                  >
                    <tr className="h-[30px] rounded-lg">
                      {tbColumns.map((col) => (
                        <td key={col.key} className="text-sm text-text-primary align-middle text-center">
                          {col.key === "status" ? (
                            <span
                              className={`px-3 py-1 rounded-full text-xs text-white ${item?.status === "pending"
                                  ? "bg-yellow-400"
                                  : item?.status === "paid"
                                    ? "bg-green-400"
                                    : item?.status === "partial"
                                      ? "bg-blue-400"
                                      : "bg-gray-400"
                                }`}
                            >
                              {item?.status}
                            </span>
                          ) : col.key === "name" ? (
                            <span>{item?.supplier?.firstName} {item?.supplier?.lastName}</span>
                          ) : (
                            item[col.key] || "N/A"
                          )}
                        </td>
                      ))}
                    </tr>
                  </TableLayout>
                </div>
              </div>

              {/* Payments Table */}
              {item?.supplierPayments && item.supplierPayments.length > 0 && (
                <div className="w-full min-w-0">
                  <div className="w-full overflow-x-auto">
                    <TableLayout columns={tb2Columns} className="min-w-[750px] w-full">
                      {item.supplierPayments.map((row) => (
                        <tr key={row.id || row._id} className="h-[30px] rounded-lg">
                          {tb2Columns.map((col) => (
                            <td key={col.key} className="text-sm text-text-primary align-middle text-center">
                              {col.key === "status" ? (
                                <Button
                                  className={`!py-1 px-3 text-xs rounded-full ${row.status === "active" ? "bg-primary text-white" : "bg-primary/50 text-white"
                                    }`}
                                >
                                  {row.status}
                                </Button>
                              ) : col.key === "paymentDate" || col.key === "paidDate" ? (
                                <span>{formatDate(row[col.key])}</span>
                              ) : col.key === "cancellation" ? (
                                <span>{row?.cancellation ? "Cancelled" : "N/A"}</span>
                              ) : col.key === "paymentProof" ? (
                                row?.paymentProof && (
                                  <div
                                    onClick={() => downloadReceipt(row?.paymentProof)}
                                    className="text-primary underline cursor-pointer text-xs"
                                  >
                                    Download
                                  </div>
                                )
                              ) : (
                                row[col.key] || "N/A"
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </TableLayout>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-6 capitalize min-w-0 max-w-full overflow-hidden">
      <h1 className="font-outfit font-bold text-[20px] min-w-0">Post Sales Supplier</h1>
      {hasData ? (
        <div className="w-full flex flex-col gap-4 capitalize min-w-0 max-w-full">
          <ServiceCard
            title="Accommodation"
            icon={Accommodation}
            data={queryDetails?.postSalesSupplier?.accommodation}
            serviceType="accommodation"
          />
          <ServiceCard
            title="Activity"
            icon={Activity}
            data={queryDetails?.postSalesSupplier?.activity}
            serviceType="activity"
          />
          <ServiceCard
            title="Flight"
            icon={Flight}
            data={queryDetails?.postSalesSupplier?.flight}
            serviceType="flight"
          />
          <ServiceCard
            title="Insurance"
            icon={Insurance}
            data={queryDetails?.postSalesSupplier?.insurance}
            serviceType="insurance"
          />
          <ServiceCard
            title="Transport"
            icon={Transport}
            data={queryDetails?.postSalesSupplier?.transport}
            serviceType="transport"
          />
        </div>
      ) : (
        <h1 className="text-text-secondary items-center font-medium mt-4">
          No Post Sales Supplier Found Confirm Proposal First
        </h1>
      )}

      {/* update payment */}
      {updatePayment && (
        <UpdatePayment
          serviceDetails={selectedService}
          onChange={() => setUpdatePayment(false)}
          refetchQueryDetails={refetchQueryDetails}
          queryDetails={queryDetails}
        />
      )}
    </div>
  );
};

export default PostSalesSupplierSection;
