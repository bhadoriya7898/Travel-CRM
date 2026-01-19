import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import axiosInstance from "../../utils/axiosInstance";
import ActiveToggleButton from "../ui/ActiveToggleButton";
import BranchSelector from "../ui/BranchSelector";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";
import Selector from "../ui/Selector";
import { toast } from "react-toastify";

const AddRole = ({ onChange, fetchTree, fetchRoles }) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm();
  const [selectedBranch, setSelectedBranch] = useState();
  const [parents, setParents] = useState([]);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user.userType === "manager") {
      const formattedRoles = user?.branch?.roles?.map((role) => ({
        value: role._id,
        label: role.name,
      }));
      setParents(formattedRoles.filter((role) => role.label !== "Admin"));
    }
  }, [user]);

  useEffect(() => {
    if (selectedBranch?.roles) {
      const formattedRoles = selectedBranch.roles.map((role) => ({
        value: role._id,
        label: role.name,
      }));
      setParents(formattedRoles);
    }
  }, [selectedBranch]);

  const onFromSubmit = async (data) => {
    const branchId =
      user.userType === "admin" ? selectedBranch?._id : user.branch?._id;

    const payload = {
      ...data,
      branch: branchId,
    };

    try {
      const { data } = await axiosInstance.post("roles/create", payload);
      if (!data.success) {
        toast.error("Failed to add role. Please try again");
        return;
      }
      toast.success(data.message);
      onChange();
      fetchTree();
      fetchRoles();
    } catch (error) {
      console.error("Error In Adding Role ", error);
      toast.error("Failed to add role. Please try again");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFromSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Role
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>
        {user.userType === "admin" && (
          <span>
            <label>Select Branch</label>
            <BranchSelector
              className="!w-[200px]"
              setSelectedBranch={setSelectedBranch}
              selectedBranch={selectedBranch}
            />
          </span>
        )}

        <Selector
          control={control}
          id={"parent"}
          label="Parent"
          register={register}
          setValue={setValue}
          options={parents}
          className={" !w-full"}
          required
        />
        <InputBox
          label="Role Name"
          id="name"
          register={register}
          registerOptions={{ required: "Role name is  required" }}
          errorMessage={errors?.name?.message}
          placeholder="Enter Role Name"
          type="text"
        />
        <ActiveToggleButton id="status" register={register} control={control} />
        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white justify-center"
        >
          Submit
        </Button>
      </form>
    </ModalContainer>
  );
};

const EditRole = ({ roles, onChange, data, fetchTree, fetchRoles }) => {
  const [parents, setParents] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      _id: "",
      name: "",
      parent: "",
      status: "inactive",
    },
  });
  useEffect(() => {
    if (data) {
      const adminRole = roles.find((role) => role.name === "Admin");
      const editedRole = roles.find((role) => role._id === data.id);
      reset({
        _id: editedRole?._id || "",
        name: editedRole?.name || "",
        parent: editedRole?.parent || "",
        status: editedRole?.status || "inactive",
      });

      // Exclude the current role from parents list
      const filterRoles = roles?.filter(
        (role) =>
          role.branch === editedRole.branch && role._id !== editedRole._id
      );
      const formattedRoles = filterRoles.map((role) => ({
        value: role._id,
        label: role.name,
      }));
      formattedRoles.push({ value: adminRole._id, label: adminRole.name });
      setParents(formattedRoles);
      setValue("parent", editedRole?.parent || "");
    }
  }, [data, roles, reset, setValue]);

  const onFromSubmit = async (updatedData) => {
    const payload = {
      ...updatedData,
    };

    try {
      const { data } = await axiosInstance.put("/roles/update", payload);
      if (!data.success) {
        toast.error("Failed to add role. Please try again");
        return;
      }
      toast.success(data.message);
      onChange();
      fetchTree();
      fetchRoles();
    } catch (error) {
      console.error("Error In Editing Role ", error);
      toast.error("Failed to add role. Please try again");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFromSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Role
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>
        <Selector
          control={control}
          id={"parent"}
          label="Parent"
          register={register}
          setValue={setValue}
          options={parents}
          className={" !w-full"}
          required
        />
        <InputBox
          label="Role Name"
          id="name"
          register={register}
          type="text"
          placeholder="Enter Role Name"
          registerOptions={{ required: "Role name is  required" }}
          errorMessage={errors?.name?.message}
        />
        <ActiveToggleButton id="status" register={register} control={control} />
        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white justify-center"
        >
          Submit
        </Button>
      </form>
    </ModalContainer>
  );
};

export { AddRole, EditRole };
