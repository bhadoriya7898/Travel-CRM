// src/pages/Queries/AssignStaffPopover.jsx
import Selector from "../../components/ui/Selector";
import OverlayContainer from "../../components/ui/OverlayContainer";

const AssignStaffPopover = ({
  query,
  control,
  register,
  setValue,
  assignToRoles,
  assignToModel,
  setAssignToModel,
  updateAssignTo,
}) => {
  const open = assignToModel === query?._id;

  return (
    <div className="flex flex-col gap-[7px] relative">
      <h1 className="font-outfit font-normal text-[15px] text-text-secondary">
        Assigned to
      </h1>

      <button
        type="button"
        className="px-3 py-1 rounded-md bg-primary/5 text-sm"
        onClick={() =>
          setAssignToModel((prev) => (prev === query?._id ? null : query?._id))
        }
      >
        Assign Staff
      </button>

      {open && (
        <OverlayContainer
          onClose={(e) => {
            e.stopPropagation();
            setAssignToModel(null);
          }}
        >
          <div className="absolute right-0 top-[110%] z-50 bg-white rounded-[10px] p-[15px] w-[300px] flex flex-col gap-[15px] border border-gray-200">
            <span className="text-text-primary font-medium">
              <Selector
                key={`assignToSales_${query?._id}`}
                control={control}
                label="Assign To Sales"
                id={`assignToSales_${query?._id}`}
                register={register}
                setValue={setValue}
                defaultValue={query?.assignTo?.[0]?._id}
                options={assignToRoles?.sales?.map((user) => ({
                  label: `${user?.firstName} ${user?.lastName} (${user?.role?.name})`,
                  value: user?._id,
                }))}
                className="!w-full"
                onChange={async (userId) =>
                  await updateAssignTo(query?._id, "sales", userId)
                }
                required
              />
            </span>
            <span className="text-text-primary font-medium">
              <Selector
                key={`assignToOperations_${query?._id}`}
                control={control}
                label="Assign To Operations"
                id={`assignToOperations_${query?._id}`}
                register={register}
                setValue={setValue}
                defaultValue={query?.assignTo?.[1]?._id}
                options={assignToRoles?.operations?.map((user) => ({
                  label: `${user?.firstName} ${user?.lastName} (${user?.role?.name})`,
                  value: user?._id,
                }))}
                className="!w-full"
                onChange={async (userId) =>
                  await updateAssignTo(query?._id, "operations", userId)
                }
                required
              />
            </span>
            <span className="text-text-primary font-medium">
              <Selector
                key={`assignToAccountant_${query?._id}`}
                control={control}
                label="Assign To Accountant"
                id={`assignToAccountant_${query?._id}`}
                register={register}
                setValue={setValue}
                defaultValue={query?.assignTo?.[2]?._id}
                options={assignToRoles?.accountant?.map((user) => ({
                  label: `${user?.firstName} ${user?.lastName} (${user?.role?.name})`,
                  value: user?._id,
                }))}
                className="!w-full"
                onChange={async (userId) =>
                  await updateAssignTo(query?._id, "accountant", userId)
                }
                required
              />
            </span>
          </div>
        </OverlayContainer>
      )}
    </div>
  );
};

export default AssignStaffPopover;
