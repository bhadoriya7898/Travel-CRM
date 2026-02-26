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
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[30px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Update Payment
          </h1>
          <Button onClick={() => onChange()}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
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

          <span className="flex flex-row gap-[22px] w-full">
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

        <div className="flex justify-end w-full gap-[10px]">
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

  return (
    <div className="w-full flex flex-col gap-[20px] flex-wrap capitalize">
      <h1 className="font-outfit font-bold text-[20px]">Post Sales Supplier</h1>
      {hasData ? (
        <div className="w-full flex flex-col gap-[20px] flex-wrap capitalize">
          {/* Accommodation Div */}
          {queryDetails?.postSalesSupplier?.accommodation.length > 0 && (
            <div className="flex flex-col gap-[20px]">
              <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px]">
                <Accommodation /> Accommondation
              </h3>

              {queryDetails?.postSalesSupplier?.accommodation?.map((item) => (
                <div
                  key={item._id}
                  className="bg-secondery flex flex-col flex-wrap w-full rounded-[15px]  p-[10px] gap-[10px] "
                >
                  <div className="flex flex-row flex-wrap gap-[20px] justify-between items-center w-full">
                    <div className="flex flex-wrap flex-col">
                      <h1 className="font-outfit font-bold text-[20px] ">
                        {item?.name}
                      </h1>
                      <h3>{`${formatDate(item?.checkInDate)} - ${formatDate(
                        item?.checkOutDate
                      )}`}</h3>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                      <Button>Remark (0)</Button>
                      {(item?.supplierPayments || [])?.reduce(
                        (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
                        0
                      ) < Number(item?.amount || item?.net || 0) && (
                          <Button
                            onClick={() => {
                              setUpdatePayment(true);
                              setSelectedService({
                                service: "accommodation",
                                item: item,
                              });
                            }}
                            className="bg-primary text-white"
                          >
                            <MdOutlineModeEdit />
                            Update Payment
                          </Button>
                        )}
                    </div>
                  </div>

                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className={"w-full"}
                  >
                    <tr key={"dj"} className="h-[30px]  rounded-lg ">
                      {tbColumns.map((col) => {
                        return (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <span
                                className={` p-2 rounded-[10px] text-white  ${item?.status === "pending"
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
                              <span className="">
                                {item?.supplier?.firstName}{" "}
                                {item?.supplier?.lastName}
                              </span>
                            ) : (
                              item[col.key]
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  </TableLayout>

                  <TableLayout columns={tb2Columns} className={"w-full"}>
                    {item?.supplierPayments?.map((row) => (
                      <tr key={row.id} className="h-[30px]  rounded-lg ">
                        {tb2Columns.map((col) => (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <Button
                                className={`!py-[5px]  ${row.status === "active"
                                  ? "bg-primary text-white"
                                  : "bg-primary/50 text-white"
                                  }`}
                              >
                                {row.status}
                              </Button>
                            ) : col.key === "paymentDate" ? (
                              <span className="">
                                {formatDate(row.paymentDate)}
                              </span>
                            ) : col.key === "paidDate" ? (
                              <span className="">
                                {formatDate(row.paidDate)}
                              </span>
                            ) : col.key === "paymentProof" ? (
                              row?.paymentProof && (
                                <div
                                  onClick={() =>
                                    downloadReceipt(row?.paymentProof)
                                  }
                                  className="text-primary underline cursor-pointer"
                                >
                                  Download
                                </div>
                              )
                            ) : (
                              row[col.key]
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </TableLayout>
                </div>
              ))}
            </div>
          )}

          {/* Activity Div */}
          {queryDetails?.postSalesSupplier?.activity.length > 0 && (
            <div className="flex flex-col gap-[20px]">
              <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px]">
                <Activity /> Activity
              </h3>

              {queryDetails?.postSalesSupplier?.activity?.map((item) => (
                <div
                  key={item._id}
                  className="bg-secondery flex flex-col flex-wrap w-full rounded-[15px]  p-[10px] gap-[10px] "
                >
                  <div className="flex flex-row flex-wrap gap-[20px] justify-between items-center w-full">
                    <div className="flex flex-wrap flex-col">
                      <h1 className="font-outfit font-bold text-[20px] ">
                        {item?.name}
                      </h1>
                      <h3>{`${formatDate(item?.date)} - ${item?.start} To ${item?.end
                        }`}</h3>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                      <Button>Remark (0)</Button>
                      {(item?.supplierPayments || [])?.reduce(
                        (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
                        0
                      ) < Number(item?.amount || item?.net || 0) && (
                          <Button
                            onClick={() => {
                              setUpdatePayment(true);
                              setSelectedService({
                                service: "activity",
                                item: item,
                              });
                            }}
                            className="bg-primary text-white"
                          >
                            <MdOutlineModeEdit />
                            Update Payment
                          </Button>
                        )}
                    </div>
                  </div>

                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className={"w-full"}
                  >
                    <tr key={"dj"} className="h-[30px]  rounded-lg ">
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top"
                        >
                          {col.key === "status" ? (
                            <span
                              className={` ${item?.status === "paid"
                                ? "bg-green-400 text-white"
                                : "bg-yellow-400 text-white"
                                }`}
                            >
                              {item?.status}
                            </span>
                          ) : col.key === "name" ? (
                            <span className="">
                              {item?.supplier?.firstName}{" "}
                              {item?.supplier?.lastName}
                            </span>
                          ) : (
                            item[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  </TableLayout>

                  <TableLayout columns={tb2Columns} className={"w-full"}>
                    {item?.supplierPayments?.map((row) => (
                      <tr key={row.id} className="h-[30px]  rounded-lg ">
                        {tb2Columns.map((col) => (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <Button
                                className={`!py-[5px]  ${row.status === "active"
                                  ? "bg-primary text-white"
                                  : "bg-primary/50 text-white"
                                  }`}
                              >
                                {row.status}
                              </Button>
                            ) : col.key === "paymentDate" ? (
                              <span className="">
                                {formatDate(row.paymentDate)}
                              </span>
                            ) : col.key === "cancellation" ? (
                              <span className="">
                                {row?.cancellation ? "Cancelled" : "N/A"}
                              </span>
                            ) : col.key === "paidDate" ? (
                              <span className="">
                                {formatDate(row.paidDate)}
                              </span>
                            ) : col.key === "paymentProof" ? (
                              row?.paymentProof && (
                                <div
                                  onClick={() =>
                                    downloadReceipt(row?.paymentProof)
                                  }
                                  className="text-primary underline cursor-pointer"
                                >
                                  Download
                                </div>
                              )
                            ) : (
                              row[col.key]
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </TableLayout>
                </div>
              ))}
            </div>
          )}

          {/* Flight Div */}
          {queryDetails?.postSalesSupplier?.flight.length > 0 && (
            <div className="flex flex-col gap-[20px]">
              <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px]">
                <Flight /> Flight
              </h3>

              {queryDetails?.postSalesSupplier?.flight?.map((item) => (
                <div
                  key={item._id}
                  className="bg-secondery flex flex-col flex-wrap w-full rounded-[15px]  p-[10px] gap-[10px] "
                >
                  <div className="flex flex-row flex-wrap gap-[20px] justify-between items-center w-full">
                    <div className="flex flex-wrap flex-col">
                      <h1 className="font-outfit font-bold text-[20px] ">
                        {item?.name}
                      </h1>
                      <h3>{`${formatDate(item?.date)} - ${item?.start} To ${item?.end
                        }`}</h3>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                      <Button>Remark (0)</Button>
                      {(item?.supplierPayments || [])?.reduce(
                        (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
                        0
                      ) < Number(item?.amount || item?.net || 0) && (
                          <Button
                            onClick={() => {
                              setUpdatePayment(true);
                              setSelectedService({
                                service: "flight",
                                item: item,
                              });
                            }}
                            className="bg-primary text-white"
                          >
                            <MdOutlineModeEdit />
                            Update Payment
                          </Button>
                        )}
                    </div>
                  </div>

                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className={"w-full"}
                  >
                    <tr key={"dj"} className="h-[30px]  rounded-lg ">
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top"
                        >
                          {col.key === "status" ? (
                            <span
                              className={` ${item?.status === "paid"
                                ? "bg-green-400 text-white"
                                : "bg-yellow-400 text-white"
                                }`}
                            >
                              {item?.status}
                            </span>
                          ) : col.key === "name" ? (
                            <span className="">
                              {item?.supplier?.firstName}{" "}
                              {item?.supplier?.lastName}
                            </span>
                          ) : (
                            item[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  </TableLayout>

                  <TableLayout columns={tb2Columns} className={"w-full"}>
                    {item?.supplierPayments?.map((row) => (
                      <tr key={row.id} className="h-[30px]  rounded-lg ">
                        {tb2Columns.map((col) => (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <Button
                                className={`!py-[5px]  ${row.status === "active"
                                  ? "bg-primary text-white"
                                  : "bg-primary/50 text-white"
                                  }`}
                              >
                                {row.status}
                              </Button>
                            ) : col.key === "paymentDate" ? (
                              <span className="">
                                {formatDate(row.paymentDate)}
                              </span>
                            ) : col.key === "paidDate" ? (
                              <span className="">
                                {formatDate(row.paidDate)}
                              </span>
                            ) : col.key === "paymentProof" ? (
                              row?.paymentProof && (
                                <div
                                  onClick={() =>
                                    downloadReceipt(row?.paymentProof)
                                  }
                                  className="text-primary underline cursor-pointer"
                                >
                                  Download
                                </div>
                              )
                            ) : (
                              row[col.key]
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </TableLayout>

                  {/* <TableLayout
              columns={[
                { key: "name", label: "Supplier" },
                { key: "Status", label: "Status" },
                { key: "Payment", label: "Payment" },
                { key: "net", label: "Amount" },
              ]}
              className={"w-full"}
            >
              <tr key={"dj"} className="h-[30px]  rounded-lg ">
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="text-sm text-text-primary align-top"
                  >
                    {col.key === "status" ? (
                      <span
                        className={` ${
                          row?.status === "paid"
                            ? "bg-green-400 text-white"
                            : "bg-yellow-400 text-white"
                        }`}
                      >
                        {row?.status}
                      </span>
                    ) : col.key === "name" ? (
                      <span className="">
                        {item?.supplier?.firstName} {item?.supplier?.lastName}
                      </span>
                    ) : (
                      item[col.key]
                    )}
                  </td>
                ))}
              </tr>
            </TableLayout>

            <TableLayout columns={tb2Columns} className={"w-full"}>
              {filteredBraches?.map((row) => (
                <tr key={row.id} className="h-[30px]  rounded-lg ">
                  {tb2Columns.map((col) => (
                    <td
                      key={col.key}
                      className="text-sm text-text-primary align-top"
                    >
                      {col.key === "status" ? (
                        <Button
                          className={`!py-[5px]  ${
                            row.status === "active"
                              ? "bg-primary text-white"
                              : "bg-primary/50 text-white"
                          }`}
                        >
                          {row.status}
                        </Button>
                      ) : col.key === "Date" ? (
                        <span className="">{formatDate(row.createdAt)}</span>
                      ) : col.key === "Edit" ? (
                        <Button className="bg-white">
                          <RiEditLine />
                        </Button>
                      ) : (
                        row[col.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </TableLayout> */}
                </div>
              ))}
            </div>
          )}

          {/* Insurance Div */}
          {queryDetails?.postSalesSupplier?.insurance.length > 0 && (
            <div className="flex flex-col gap-[20px]">
              <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px]">
                <Insurance /> Insurance
              </h3>

              {queryDetails?.postSalesSupplier?.insurance?.map((item) => (
                <div
                  key={item._id}
                  className="bg-secondery flex flex-col flex-wrap w-full rounded-[15px]  p-[10px] gap-[10px] "
                >
                  <div className="flex flex-row flex-wrap gap-[20px] justify-between items-center w-full">
                    <div className="flex flex-wrap flex-col">
                      <h1 className="font-outfit font-bold text-[20px] ">
                        {item?.name}
                      </h1>
                      <h3>{` ${formatDate(item?.date)} `}</h3>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                      <Button>Remark (0)</Button>
                      {(item?.supplierPayments || [])?.reduce(
                        (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
                        0
                      ) < Number(item?.amount || item?.net || 0) && (
                          <Button
                            onClick={() => {
                              setUpdatePayment(true);
                              setSelectedService({
                                service: "insurance",
                                item: item,
                              });
                            }}
                            className="bg-primary text-white"
                          >
                            <MdOutlineModeEdit />
                            Update Payment
                          </Button>
                        )}
                    </div>
                  </div>

                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className={"w-full"}
                  >
                    <tr key={"dj"} className="h-[30px]  rounded-lg ">
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top text-center"
                        >
                          {col.key === "status" ? (
                            <span
                              className={` ${item?.status === "paid"
                                ? "bg-green-400 text-white"
                                : "bg-yellow-400 text-white"
                                }`}
                            >
                              {item?.status}
                            </span>
                          ) : col.key === "name" ? (
                            <span className="">
                              {item?.supplier?.firstName}{" "}
                              {item?.supplier?.lastName}
                            </span>
                          ) : (
                            item[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  </TableLayout>

                  <TableLayout columns={tb2Columns} className={"w-full"}>
                    {item?.supplierPayments?.map((row) => (
                      <tr key={row.id} className="h-[30px]  rounded-lg ">
                        {tb2Columns.map((col) => (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <Button
                                className={`!py-[5px]  ${row.status === "active"
                                  ? "bg-primary text-white"
                                  : "bg-primary/50 text-white"
                                  }`}
                              >
                                {row.status}
                              </Button>
                            ) : col.key === "paymentDate" ? (
                              <span className="">
                                {formatDate(row.paymentDate)}
                              </span>
                            ) : col.key === "paidDate" ? (
                              <span className="">
                                {formatDate(row.paidDate)}
                              </span>
                            ) : col.key === "paymentProof" ? (
                              row?.paymentProof && (
                                <div
                                  onClick={() =>
                                    downloadReceipt(row?.paymentProof)
                                  }
                                  className="text-primary underline cursor-pointer"
                                >
                                  Download
                                </div>
                              )
                            ) : (
                              row[col.key]
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </TableLayout>
                </div>
              ))}
            </div>
          )}

          {/* Transport Div */}
          {queryDetails?.postSalesSupplier?.transport.length > 0 && (
            <div className="flex flex-col gap-[20px]">
              <h3 className="font-outfit font-bold text-[20px] inline-flex items-center gap-[10px]">
                <Transport /> Transport
              </h3>

              {queryDetails?.postSalesSupplier?.transport?.map((item) => (
                <div
                  key={item._id}
                  className="bg-secondery flex flex-col flex-wrap w-full rounded-[15px]  p-[10px] gap-[10px] "
                >
                  <div className="flex flex-row flex-wrap gap-[20px] justify-between items-center w-full">
                    <div className="flex flex-wrap flex-col">
                      <h1 className="font-outfit font-bold text-[20px] ">
                        {item?.name}
                      </h1>
                      <h3>{`${formatDate(item?.date)} - ${item?.start} To ${item?.end
                        }`}</h3>
                    </div>
                    <div className="flex flex-row gap-[20px]">
                      <Button>Remark (0)</Button>
                      {(item?.supplierPayments || [])?.reduce(
                        (acc, obj) => acc + (!obj.cancellation ? Number(obj.amount || 0) : 0),
                        0
                      ) < Number(item?.amount || item?.net || 0) && (
                          <Button
                            onClick={() => {
                              setUpdatePayment(true);
                              setSelectedService({
                                service: "transport",
                                item: item,
                              });
                            }}
                            className="bg-primary text-white"
                          >
                            <MdOutlineModeEdit />
                            Update Payment
                          </Button>
                        )}
                    </div>
                  </div>

                  <TableLayout
                    columns={[
                      { key: "name", label: "Supplier" },
                      { key: "status", label: "Status" },
                      { key: "payment", label: "Payment" },
                      { key: "net", label: "Amount" },
                    ]}
                    className={"w-full"}
                  >
                    <tr key={"dj"} className="h-[30px]  rounded-lg ">
                      {tbColumns.map((col) => (
                        <td
                          key={col.key}
                          className="text-sm text-text-primary align-top"
                        >
                          {col.key === "status" ? (
                            <span
                              className={` ${item?.status === "paid"
                                ? "bg-green-400 text-white"
                                : "bg-yellow-400 text-white"
                                }`}
                            >
                              {item?.status}
                            </span>
                          ) : col.key === "name" ? (
                            <span className="">
                              {item?.supplier?.firstName}{" "}
                              {item?.supplier?.lastName}
                            </span>
                          ) : (
                            item[col.key]
                          )}
                        </td>
                      ))}
                    </tr>
                  </TableLayout>

                  <TableLayout columns={tb2Columns} className={"w-full"}>
                    {item?.supplierPayments?.map((row) => (
                      <tr key={row.id} className="h-[30px]  rounded-lg ">
                        {tb2Columns.map((col) => (
                          <td
                            key={col.key}
                            className="text-sm text-text-primary align-top text-center"
                          >
                            {col.key === "status" ? (
                              <Button
                                className={`!py-[5px]  ${row.status === "active"
                                  ? "bg-primary text-white"
                                  : "bg-primary/50 text-white"
                                  }`}
                              >
                                {row.status}
                              </Button>
                            ) : col.key === "paymentDate" ? (
                              <span className="">
                                {formatDate(row.paymentDate)}
                              </span>
                            ) : col.key === "paidDate" ? (
                              <span className="">
                                {formatDate(row.paidDate)}
                              </span>
                            ) : col.key === "paymentProof" ? (
                              row?.paymentProof && (
                                <div
                                  onClick={() => downloadReceipt(row?.receipt)}
                                  className="text-primary underline cursor-pointer"
                                >
                                  Download
                                </div>
                              )
                            ) : (
                              row[col.key]
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </TableLayout>
                </div>
              ))}
            </div>
          )}

          {updatePayment && (
            <UpdatePayment
              serviceDetails={selectedService}
              onChange={() => setUpdatePayment(false)}
              refetchQueryDetails={refetchQueryDetails}
              queryDetails={queryDetails}
            />
          )}
        </div>
      ) : (
        <h1 className="text-text-secondary items-center">
          No Post Sales Supplier Found Confirm Proposal First
        </h1>
      )}
    </div>
  );
};

export default PostSalesSupplierSection;
