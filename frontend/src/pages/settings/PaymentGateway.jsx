/* eslint-disable no-unused-vars */
import { useEffect, useState, useCallback } from "react";
import BranchSelector from "../../components/ui/BranchSelector";
import Button from "../../components/ui/Button";
import ActiveToggleButton from "../../components/ui/ActiveToggleButton";
import { useForm } from "react-hook-form";
import InputBox from "../../components/ui/InputBox";
import axiosInstance from "../../utils/axiosInstance";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const PaymentGateway = () => {
  const { user } = useSelector((state) => state.auth);
  const {
    register,
    control,
    watch,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm();
  const [editSettings, setEditSettings] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const enabled = watch("enabled");

  const fetchData = useCallback(async () => {
    if (!selectedBranch?._id) return;
    try {
      const [{ data: tokenData }, { data: featureData }] = await Promise.all([
        axiosInstance.get(
          `api-token/get/feature?feature=payment-gateway&branch=${selectedBranch._id}`
        ),
        axiosInstance.get(
          `admin-settings/additional-features?feature=payment-gateway&branch=${selectedBranch._id}`
        ),
      ]);

      if (tokenData.success && tokenData.apiToken?.tokens) {
        reset({
          ...tokenData.apiToken.tokens,
          enabled: featureData?.additionalFeature?.enabled
            ? "active"
            : "inactive",
        });
      } else {
        setValue(
          "enabled",
          featureData?.additionalFeature?.enabled ? "active" : "inactive"
        );
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load payment gateway settings");
    }
  }, [selectedBranch, setValue, reset]);

  useEffect(() => {
    fetchData();
    setEditSettings(false);
  }, [fetchData]);

  const updateApiToken = async (formData) => {
    try {
      const { enabled, ...tokens } = formData;
      const payload = {
        feature: "payment-gateway",
        branch: selectedBranch._id,
        tokens,
      };
      const res = await axiosInstance.post("api-token/update", payload);
      toast.success(res.data.message);
      setEditSettings(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to update settings");
      console.log(error);
    }
  };

  const toggleFeature = async () => {
    try {
      const payload = {
        name: "payment-gateway",
        branch: selectedBranch._id,
        user: user?._id,
      };
      const res = await axiosInstance.post(
        "admin-settings/additional-features/toggle",
        payload
      );
      toast.success(res.data.message);
      fetchData();
    } catch (error) {
      toast.error("Toggle failed");
      console.log(error);
    }
  };

  const onSubmit = (formData) => updateApiToken(formData);

  return (
    <>
      <div className="flex w-full justify-between items-center flex-wrap mb-4 gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          Payment Gateway Settings (Razorpay)
        </h1>
        <span className="flex flex-row gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <BranchSelector
              className="!w-[200px]"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
            />
          </div>
          <Button
            onClick={() => setEditSettings(true)}
            className="bg-primary text-white"
          >
            Edit Setting
          </Button>
        </span>
      </div>

      <div>
        <ActiveToggleButton
          label="Enable / Disable "
          className="!w-fit"
          id="enabled"
          register={register}
          control={control}
          onClick={toggleFeature}
        />

        {enabled === "active" && (
          <div className="flex flex-col gap-10px py-[20px]">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-[20px]"
            >
              <InputBox
                label="Razorpay Key ID*"
                id="RAZORPAY_KEY_ID"
                register={register}
                type="text"
                placeholder="rzp_test_xxxxxxxxxxxx"
                className="w-full"
                bg="bg-white"
                required
                isfrezz={!editSettings}
              />
              <InputBox
                label="Razorpay Key Secret*"
                id="RAZORPAY_KEY_SECRET"
                register={register}
                type="text"
                placeholder="your_key_secret_here"
                className="w-full"
                bg="bg-white"
                required
                isfrezz={!editSettings}
              />
              <InputBox
                label="Razorpay Webhook Secret*"
                id="RAZORPAY_WEBHOOK_SECRET"
                register={register}
                type="text"
                placeholder="whsec_xxxxxxxxxxxxxxxx"
                className="w-full"
                bg="bg-white"
                required
                isfrezz={!editSettings}
              />

              <div className="w-full text-center">
                {editSettings && (
                  <Button
                    loading={isSubmitting}
                    type="submit"
                    className="bg-primary text-white !w-fit"
                  >
                    Update
                  </Button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
};

export default PaymentGateway;
