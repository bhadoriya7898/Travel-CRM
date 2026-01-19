import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import InputBox from "../components/ui/InputBox";
import { useForm } from "react-hook-form";
import Button from "../components/ui/Button";
import axiosInstance from "../utils/axiosInstance";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  const [edit, setEdit] = useState(false);

  const [disabled, setDisabled] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      ...user,
      email: user.email,
      mobile: user.mobile,
      website: user.website,
    },
  });

  const handleFormSubmit = async (data) => {
    try {
      const payload = {
        firstName: data?.firstName,
        lastName: data?.lastName,
        mobile: data?.mobile,
        website: data?.website,
      };
      console.log(payload);
      const res = await axiosInstance.put("/users/update/profile", payload);

      console.log(res);
    } catch (error) {}
    console.log(error);
  };

  return (
    <div className="flex w-full flex-col  gap-[54px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex w-full flex-col  gap-[30px] "
      >
        <div className="flex w-full justify-between flex-wrap">
          <div className="flex flex-row gap-[12px] items-center ">
            <span className="h-[42px] w-[42px] bg-primary rounded-full flex items-center justify-center text-white">
              {user?.firstName[0]}
            </span>
            <span className="flex flex-col ">
              <h1 className="font-bold text-text-primary text-[24px]">{`${user?.firstName} ${user?.lastName}`}</h1>
              <span className="text-[16px]">
                <p>
                  Email:<span className="text-primary">{user?.email}</span>
                </p>
                <p>
                  Last Login:{" "}
                  <span className="text-text-primary"> 25/4/2025</span>
                </p>
              </span>
            </span>
          </div>
          <span className="flex flex-row gap-[20px]">
            <Button
              className={`!h-[50px] ${!edit ? "bg-primary text-white" : ""}`}
              onClick={() => setEdit(!edit)}
            >
              {edit ? "Cancle" : "Edit"}
            </Button>
            {edit && (
              <Button
                loading={isSubmitting}
                type="submit"
                className={`bg-primary text-white !h-[50px]`}
              >
                Save
              </Button>
            )}
          </span>
        </div>

        <div className="flex flex-col gap-[30px] ">
          <div className="bg-primary/5 rounded-[20px] w-full flex flex-col gap-[20px] p-[20px]">
            <h1 className="text-[24px] font-medium font-outfit ]">
              User Information
            </h1>
            <div className="flex w-full flex-col md:flex-row flex-wrap justify-between">
              <InputBox
                className={"w-[240px] text-text-primary"}
                bg=""
                id={"email"}
                label={"Email"}
                register={register}
                required
                placeholder=""
                type="text"
                isfrezz={!edit}
              />
              <InputBox
                className={"w-[240px] text-text-primary"}
                bg=""
                id={"mobile"}
                label={"Mobile"}
                register={register}
                required
                placeholder=""
                type="text"
                isfrezz={!edit}
              />
              <InputBox
                className={"w-[240px] text-text-primary"}
                bg=""
                id={"website"}
                label={"Website"}
                register={register}
                required
                placeholder=""
                type="text"
                isfrezz={!edit}
              />
            </div>
          </div>

          <div className="bg-primary/5 rounded-[20px] w-full flex flex-col gap-[20px] p-[20px]">
            <h1 className="text-[24px] font-medium font-outfit ]">
              Locale Information
            </h1>
            <div className="flex w-full flex-col  flex-wrap  gap-[25px]">
              <span className="flex flex-row flex-wrap justify-between">
                <InputBox
                  className={"!w-[408px] text-text-primary"}
                  bg=""
                  id={"language"}
                  label={"Language"}
                  register={register}
                  required
                  placeholder=""
                  type="text"
                  isfrezz={!edit}
                />
                <InputBox
                  className={"!w-[408px] text-text-primary"}
                  bg=""
                  id={"countryLocation"}
                  label={"Country Location"}
                  register={register}
                  required
                  placeholder=""
                  type="text"
                  isfrezz={!edit}
                />
              </span>
              <span className="flex flex-row flex-wrap justify-between">
                <InputBox
                  className={"!w-[408px] text-text-primary"}
                  bg=""
                  id={"timeFormate"}
                  label={"Time Formate"}
                  register={register}
                  required
                  placeholder=""
                  type="text"
                  isfrezz={!edit}
                />
                <InputBox
                  className={"!w-[408px] text-text-primary"}
                  bg=""
                  id={"timeZone"}
                  label={"Time Zone"}
                  register={register}
                  required
                  placeholder=""
                  type="text"
                  isfrezz={!edit}
                />
              </span>
            </div>
          </div>
        </div>
      </form>

      <div className="bg-primary/5 rounded-[20px] w-full flex flex-col gap-[20px] p-[20px]">
        <div className="flex flex-row gap-[10px]  justify-between">
          <h1 className="text-[24px] font-medium font-outfit ">Signature</h1>
          <Button className="bg-primary text-white">Edit</Button>
        </div>
        <div className="flex w-full flex-col  flex-wrap  gap-[25px]">
          <h1>Thanks & Regards,</h1>
          <span>
            <h1>Team {user?.branch?.name || "Travool"}</h1>
            <h1>{user?.mobile}</h1>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Profile;
