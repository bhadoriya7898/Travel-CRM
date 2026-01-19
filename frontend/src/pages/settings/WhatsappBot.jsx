import { useEffect, useState } from "react";
import BranchSelector from "../../components/ui/BranchSelector";
import Button from "../../components/ui/Button";
import ActiveToggleButton from "../../components/ui/ActiveToggleButton";
import { useForm } from "react-hook-form";
import InputBox from "../../components/ui/InputBox";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";
import { useSelector } from "react-redux";

const WhatsappBot = () => {
  const { user } = useSelector((state) => state.auth);
  const {
    register,
    control,
    watch,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm();
  const [editSettings, setEditSettings] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState();
  const enabled = watch("enabled");

  const getApiTokenData = async () => {
    try {
      const { data } = await axiosInstance.get(
        `api-token/get/feature?feature=whatsapp-bot&branch=${selectedBranch?._id}`
      );
      if (data.success) {
        const TWILIO_AUTH_TOKEN =
          data.apiToken?.tokens?.TWILIO_AUTH_TOKEN || "";
        const TWILIO_ACCOUNT_SID =
          data.apiToken?.tokens?.TWILIO_ACCOUNT_SID || "";
        const TWILIO_CONFIRM_BTN_CONTENT_SID =
          data.apiToken?.tokens?.TWILIO_CONFIRM_BTN_CONTENT_SID || "";
        setValue("TWILIO_AUTH_TOKEN", TWILIO_AUTH_TOKEN);
        setValue("TWILIO_ACCOUNT_SID", TWILIO_ACCOUNT_SID);
        setValue(
          "TWILIO_CONFIRM_BTN_CONTENT_SID",
          TWILIO_CONFIRM_BTN_CONTENT_SID
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getToggleDetails = async () => {
    try {
      const { data } = await axiosInstance.get(
        `admin-settings/additional-features?feature=whatsapp-bot&branch=${selectedBranch?._id}`
      );
      const { additionalFeature } = data;
      if (additionalFeature) {
        setValue(
          "enabled",
          additionalFeature?.enabled === true ? "active" : "inactive"
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateApiToken = async (data) => {
    delete data?.enabled;
    const payload = {
      feature: "whatsapp-bot",
      branch: selectedBranch?._id,
      tokens: { ...data },
    };

    try {
      const res = await axiosInstance.post("api-token/update", payload);
      toast.success(res.data.message);
      console.log(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const toggleFeature = async () => {
    const payload = {
      name: "whatsapp-bot",
      branch: selectedBranch?._id,
      user: user?._id,
    };

    try {
      const res = await axiosInstance.post(
        "admin-settings/additional-features/toggle",
        payload
      );
      toast.success(res.data.message);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (selectedBranch) {
      getApiTokenData();
      getToggleDetails();
    }
  }, [selectedBranch, setValue]);

  return (
    <>
      <div className="flex w-full justify-between items-center flex-wrap mb-4 gap-[20px]">
        <h1 className="font-outfit font-semibold text-[24px] text-text-primary">
          WhatsApp Bot Settings (Twilio)
        </h1>

        <span className="flex flex-row gap-3 flex-wrap">
          <div className="flex  items-center gap-2 ">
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
        <div>
          <ActiveToggleButton
            label="Enable / Disable "
            className="!w-fit"
            id={"enabled"}
            register={register}
            control={control}
            onClick={toggleFeature}
          />
        </div>

        {enabled === "active" && (
          <div className="flex flex-col gap-10px py-[20px]">
            <form
              id="credentialForm"
              name="credentialForm"
              onSubmit={handleSubmit(updateApiToken)}
              className="flex flex-col gap-[20px]"
            >
              <InputBox
                label="Twilio Auth Token*"
                id="TWILIO_AUTH_TOKEN"
                register={register}
                type="text"
                placeholder="ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
                className="w-full"
                bg="bg-white"
                required
                isfrezz={!editSettings}
              />
              <InputBox
                label="Twilio Account SID*"
                id="TWILIO_ACCOUNT_SID"
                register={register}
                type="text"
                placeholder="your_auth_token_here"
                className="w-full"
                bg="bg-white"
                required
                isfrezz={!editSettings}
              />
              <InputBox
                label="Twilio Confirmation Button Content SID*"
                id="TWILIO_CONFIRM_BTN_CONTENT_SID"
                register={register}
                type="text"
                placeholder="HXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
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
                    className="bg-primary !w-fit text-white "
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

export default WhatsappBot;
