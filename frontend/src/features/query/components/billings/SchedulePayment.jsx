import { useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import { useForm } from "react-hook-form";
import ModalContainer from "../../../../components/ui/ModalContainer";
import Button from "../../../../components/ui/Button";
import InputBox from "../../../../components/ui/InputBox";
import Selector from "../../../../components/ui/Selector";
import TextAreaBox from "../../../../components/ui/TextAreaBox";
import FileDropper from "../../../../components/ui/FilesDropper";

const SchedulePayment = ({
  onChange,
  queryDetails,
  refetchQueryDetails,
  selectedBilling,
  pendingAmount = 0,
}) => {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();

  const selectedStatus = watch("status");
  const tempAmount = watch("amount");

  const onFormSubmit = async (data) => {
    const payload = {
      ...data,
      _id: queryDetails?._id,
      billingId: selectedBilling?._id,
      amount: Number(data?.amount),
    };

    try {
      if (selectedBilling?._id) {
        const res = await axiosInstance.post(
          `query/update/schedule-payment`,
          payload,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        toast.success(res.data.message);
        onChange();
        refetchQueryDetails();
      } else {
        // delete payload?._id
        delete payload?.billingId;
        console.log(payload);
        const res = await axiosInstance.post(
          `query/create/schedule-payment`,
          payload
        );

        toast.success(res.data.message);
        onChange();
        refetchQueryDetails();
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(
    () =>
      reset({
        ...selectedBilling,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (tempAmount > pendingAmount) {
      toast.warn("Amount cannot be greater than Pending Amount");
      setValue("amount", pendingAmount);
    } else {
      setValue("pending", pendingAmount - Number(tempAmount));
    }
  }, [tempAmount, pendingAmount, setValue]);

  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px]">
        <span className="flex flex-row justify-between items-center gap-[40px]">
          <h1 className="text-[24px] font-semibold  ">Schedule Payment</h1>
          <Button onClick={() => onChange()}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[25px]"
        >
          <InputBox
            label="Amount"
            id="amount"
            register={register}
            type="number"
            placeholder="0"
            className="w-full"
            bg="bg-white"
            registerOptions={{
              required: "Amount is required !",
              valueAsNumber: true,
            }}
            errorMessage={errors?.message?.amount}
          />

          <InputBox
            label="Date"
            id="paymentDate"
            register={register}
            type="date"
            min={new Date().toISOString().split("T")[0]}
            placeholder="DD-MM-YYYY"
            className="w-full"
            bg="bg-white"
            registerOptions={{
              required: "Payment date is required !",
            }}
            errorMessage={errors?.message?.paymentDate}
          />

          <Selector
            control={control}
            id={"status"}
            label="Status"
            register={register}
            setValue={setValue}
            options={[
              { label: "Scheduled", value: "scheduled" },
              { label: "Paid", value: "paid" },
            ]}
            className={" !max-w-full"}
            required
          />

          <TextAreaBox
            label="Remark"
            id="remark"
            register={register}
            type="text"
            placeholder="description"
            className="w-full"
            bg="bg-white"
          />

          {selectedStatus === "paid" && (
            <Selector
              control={control}
              id={"type"}
              label="Payment Type*"
              register={register}
              setValue={setValue}
              options={[
                { label: "Cash", value: "cash" },
                { label: "Cheque", value: "cheque" },
                { label: "NEFT", value: "neft" },
                { label: "Mobile Payment", value: "mobile_payment" },
                { label: "Payzapp", value: "payzapp" },
                { label: "Razorpay", value: "razorpay" },
                { label: "Paypal", value: "paypal" },
                { label: "Payu", value: "payu" },
                { label: "UPI", value: "upi" },
                { label: "IMPS", value: "imps" },
              ]}
              className={" !max-w-full"}
              required
            />
          )}
          {selectedStatus === "paid" && (
            <FileDropper
              label="Recipt"
              setValue={setValue}
              title="image"
              subtitle="Upload Payment Recipt"
              register={register}
              name="image"
            />
          )}

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              className="bg-primary text-white"
              type="submit"
            >
              + Save
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};
export default SchedulePayment;
