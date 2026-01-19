// features/queries/Queries.jsx
import { Pagination } from "../../components/majorComponent/Pagination.jsx";
import BranchSelector from "../../components/ui/BranchSelector";
import {
  AddQuery,
  EditQuery,
} from "../../components/subComponents/queryComponents/AddEditQuery.jsx";
import QueriesFilterForm from "../../components/queryComponents/QueriesFilterForm";
import QueriesHeader from "../../components/queryComponents/QueriesHeader";
import QueriesList from "../../components/queryComponents/QueriesList";
import QueriesStatsRow from "../../components/queryComponents/QueriesStatsRow";

import { useQueries } from "./hooks/useQueries";

const Queries = () => {
  const {
    // form
    register,
    handleSubmit,
    control,
    setValue,
    isSubmitting,
    watch,

    // state
    rolesByBranch,
    selectedBranch,
    setSelectedBranch,
    filterForm,
    setFilterForm,
    addQuery,
    setAddQuery,
    editQuery,
    setEditQuery,
    selectedQuery,
    setSelectedQuery,
    assignToModel,
    setAssignToModel,
    assignToRoles,
    viewProposal,
    setViewProposal,
    setStatus,
    status,

    // data
    currentData,
    stats,

    // pagination
    currentPage,
    totalPages,
    goToPage,
    changeItemsPerPage,
    itemsPerPage,
    totalRecords,

    // actions
    handleFilterFormSubmit,
    handleWhatsappShare,
    handleEmailShare,
    updateAssignTo,
    fetchQueriesDetails,
    onResetFilters,

    // utils
    formatDate,
    getTimeFromTimestamp,
    daysFromDate,
  } = useQueries();

  return (
    <>
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border border-border-color p-[20px] bg-white">
        <QueriesHeader
          onToggleFilter={() => setFilterForm((prev) => !prev)}
          onAddQuery={() => setAddQuery(true)}
          filterFormOpen={filterForm}
        >
          <BranchSelector
            className="!w-[200px]"
            setSelectedBranch={setSelectedBranch}
            selectedBranch={selectedBranch}
          />
        </QueriesHeader>

        <QueriesFilterForm
          watch={watch}
          register={register}
          control={control}
          setValue={setValue}
          rolesByBranch={rolesByBranch}
          selectedBranch={selectedBranch}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit(handleFilterFormSubmit)}
          onResetFilters={onResetFilters}
        />
        <QueriesStatsRow stats={stats} status={status} setStatus={setStatus} />

        <QueriesList
          queries={currentData}
          onEdit={(q) => {
            setSelectedQuery(q);
            setEditQuery(true);
          }}
          assignToModel={assignToModel}
          setAssignToModel={setAssignToModel}
          assignToRoles={assignToRoles}
          updateAssignTo={updateAssignTo}
          viewProposal={viewProposal}
          setViewProposal={setViewProposal}
          handleWhatsappShare={handleWhatsappShare}
          handleEmailShare={handleEmailShare}
          formatDate={formatDate}
          getTimeFromTimestamp={getTimeFromTimestamp}
          daysFromDate={daysFromDate}
          control={control}
          register={register}
          setValue={setValue}
        />

        {addQuery && (
          <AddQuery
            onChange={() => setAddQuery(false)}
            branch={selectedBranch}
            reFetchData={fetchQueriesDetails}
          />
        )}

        {editQuery && selectedQuery && (
          <EditQuery
            onChange={() => setEditQuery(false)}
            branch={selectedBranch}
            reFetchData={fetchQueriesDetails}
            defaultData={selectedQuery}
          />
        )}
      </div>

      <div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalRecords={totalRecords}
          onItemsPerPageChange={changeItemsPerPage}
          itemsPerPage={itemsPerPage}
        />
      </div>
    </>
  );
};

export default Queries;
