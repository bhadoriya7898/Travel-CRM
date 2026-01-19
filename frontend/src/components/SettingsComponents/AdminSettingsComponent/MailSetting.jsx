import { useEffect, useState } from "react";
import InputBox from "../../ui/InputBox";
import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import axiosInstance from "../../../utils/axiosInstance";
import Selector from "../../ui/Selector";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  mailSettingBanner,
  mailSettingIcon,
} from "../../../assets/customIcons";

const MailSetting = () => {
  const [mailSetting, setMailSetting] = useState();
  const { user } = useSelector((state) => state.auth);

  const fetchMailSetting = async () => {
    try {
      const res = await axiosInstance.get("/admin-settings/mail-setting/get");
      setMailSetting(res?.data?.mailSetting);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchMailSetting();
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        port: Number(data.port),
        user: user?._id,
      };
      const res = await axiosInstance.put(
        "admin-settings/mail-setting/update",
        payload
      );
      toast.success(res.data.message);
    } catch (error) {
      console.error("Error creating supplier:", error);
    }
  };

  useEffect(() => {
    if (mailSetting) {
      reset(mailSetting);
    }
  }, [mailSetting, reset]);

  return (
    <>
      <div className=" p-[20px]  ">
        <div className="flex w-full flex-col md:flex-row  gap-[35px]  p-[10px] ">
          <form
            onSubmit={handleSubmit(onFormSubmit)}
            className="flex w-full flex-col gap-[43px] rounded-[20px] border-1 border-border-color p-[20px] bg-white"
          >
            <h1 className="text-text-primary font-medium font-outfit text-[32px]">
              Setup SMTP Setting
            </h1>
            <div className="flex flex-col gap-[30px]">
              <InputBox
                label="Name*"
                id="name"
                register={register}
                type="text"
                placeholder="Vijay Patel"
                className="w-full"
                bg="bg-white"
                required
              />
              <InputBox
                label="Email*"
                id="email"
                register={register}
                type="email"
                placeholder="info@itsunicorn.com"
                className="w-full"
                bg="bg-white"
                required
              />
              <InputBox
                label="Passsword*"
                id="password"
                register={register}
                type="password"
                placeholder=""
                className="w-full"
                bg="bg-white"
                required
              />
              <InputBox
                label="SMTP Server*"
                id="smtpServer"
                register={register}
                type="text"
                placeholder="jeihvishfkh"
                className="w-full"
                bg="bg-white"
                required
                // isfrezz={true}
              />
              <InputBox
                label="Port*"
                id="port"
                register={register}
                type="Number"
                placeholder="465"
                className="w-full"
                bg="bg-white"
                required
                // isfrezz={true}
              />

              <Selector
                control={control}
                id={"securityType"}
                label="Security Type*"
                register={register}
                setValue={setValue}
                options={[
                  { label: "SSL", value: "SSl" },
                  { label: "TSL", value: "TSL" },
                ]}
                className={"!w-full"}
                required
              />
            </div>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white w-[50%] justify-center"
            >
              Save
            </Button>
          </form>
          <div className="bg-white p-6 rounded-[20px] border border-border-color w-full max-w-[660px] mx-auto flex flex-col gap-[32px]">
            {/* Section Header */}
            <div className="rounded-[16px] bg-primary/90 py-4 px-8 mb-2 w-full">
              <h2 className="text-white font-semibold text-2xl">
                Configure Email
              </h2>
            </div>

            {/* Description */}
            <div>
              <p className="text-lg mb-4">
                Connect your email inbox and transform the way you do sales.
              </p>
              <div className="flex flex-row flex-wrap w-full justify-between gap-5 mb-7">
                {/* Feature 1 */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-primary/10 w-[180px]">
                  <img
                    src={mailSettingIcon}
                    alt="CRM Info"
                    className="w-12 h-12 mb-2"
                  />
                  <span className="text-center text-base font-medium">
                    Access your customer emails with holistic CRM information
                  </span>
                </div>
                {/* Feature 2 */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-primary/10 w-[180px]">
                  <img
                    src={mailSettingIcon}
                    alt="CRM Records"
                    className="w-12 h-12 mb-2"
                  />
                  <span className="text-center text-base font-medium">
                    Send and receive mails from inside CRM records
                  </span>
                </div>
                {/* Feature 3 */}
                <div className="flex flex-col items-center p-4 rounded-xl bg-primary/10 w-[180px]">
                  <img
                    src={mailSettingIcon}
                    alt="Inbox Sync"
                    className="w-12 h-12 mb-2"
                  />
                  <span className="text-center text-base font-medium">
                    Synchronize your email inbox
                  </span>
                </div>
              </div>
            </div>

            {/* SMTP Settings List */}
            <div className="flex flex-col gap-2">
              <h3 className="font-semibold text-lg mb-1">
                Use the Following settings:
              </h3>
              <ol className="list-decimal list-inside text-base leading-relaxed">
                <li>
                  Mail.com SMTP server address:{" "}
                  <span className="font-medium">smtp.yourdomain.com</span>
                </li>
                <li>
                  Mail.com SMTP username:{" "}
                  <span className="font-medium">
                    Your full yourdomain.com email address
                  </span>
                </li>
                <li>
                  Mail.com SMTP password:{" "}
                  <span className="font-medium">
                    Your yourdomain.com password
                  </span>
                </li>
                <li>
                  Mail.com SMTP port: <span className="font-medium">587</span>{" "}
                  (alternatives: <span className="font-medium">465</span> and{" "}
                  <span className="font-medium">25</span>)
                </li>
                <li>
                  Mail.com SMTPTLS/SSL required:{" "}
                  <span className="font-medium">yes</span> (no can be used as an
                  alternative)
                </li>
              </ol>
            </div>

            {/* Footer Illustration */}
            <div className="flex justify-center w-full mt-8">
              <img
                src={mailSettingBanner}
                alt="Email illustration"
                className="max-h-[200px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MailSetting;
