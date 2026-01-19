// src/pages/Queries/QueriesList.jsx
import QueryCard from "./QueryCard";

const QueriesList = ({
  queries,
  control,
  register,
  setValue,
  assignToRoles,
  assignToModel,
  setAssignToModel,
  viewProposal,
  setViewProposal,
  updateAssignTo,
  handleWhatsappShare,
  handleEmailShare,
  onEdit,
  formatDate,
  getTimeFromTimestamp,
}) => {
  if (!queries || !queries.length) return null;

  return (
    <div className="flex flex-col w-full gap-[15px]">
      {queries
        .slice()
        .reverse()
        .map((query) => (
          <QueryCard
            key={query?._id}
            query={query}
            control={control}
            register={register}
            setValue={setValue}
            assignToRoles={assignToRoles}
            assignToModel={assignToModel}
            setAssignToModel={setAssignToModel}
            viewProposal={viewProposal}
            setViewProposal={setViewProposal}
            updateAssignTo={updateAssignTo}
            handleWhatsappShare={handleWhatsappShare}
            handleEmailShare={handleEmailShare}
            onEdit={onEdit}
            formatDate={formatDate}
            getTimeFromTimestamp={getTimeFromTimestamp}
          />
        ))}
    </div>
  );
};

export default QueriesList;
