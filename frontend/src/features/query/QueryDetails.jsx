import {
  GuestDocumentSection,
  MailsSection,
  PostSalesSupplierSection,
  ProposalsSection,
  QueryDetailsSection,
  SupplierCommunicationSection,
  VoucherSection,
} from "../../components/subComponents/queryComponents/queryDetailsComponents";
import FollowUpSection from "../../components/subComponents/queryComponents/queryDetailsComponents/FollowUpComponents";
import { EditQuery } from "../../components/subComponents/queryComponents/AddEditQuery";
import QueryNavBars from "../../components/subComponents/queryComponents/queryDetailsComponents/QueryNavBars";

import { useQueryDetails } from "./hooks/useQueryDetails";
import QueryDetailsHeader from "./components/queryDetails/QueryDetailsHeader";
import QueryStatusBar from "./components/queryDetails/QueryStatusBar";
import BillingSection from "./components/billings/BillingSection";

const QueryDetails = () => {
  const {
    queryId,
    editQuery,
    setEditQuery,
    queryDetails,
    activeTab,
    setActiveTab,
    queryStatus,
    isMediumDevice,
    fetchQueriesDetails,
    handleWhatsappShare,
    handleEmailShare,
    updateQueryStatus,
    createdText,
    updatedDate,
    updatedTime,
  } = useQueryDetails();

  return (
    <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[20px] bg-white">
      <QueryDetailsHeader
        queryCount={queryDetails?.count}
        queryId={queryId}
        onWhatsapp={handleWhatsappShare}
        onEmail={handleEmailShare}
        onOpenTask={() => setActiveTab("followup")}
        onEdit={() => setEditQuery(true)}
      />

      <div className="flex flex-col gap-[15px]">
        <h1>
          Created : {createdText} | Last Updated: {updatedDate} {updatedTime}
        </h1>

        <QueryStatusBar
          queryStatus={queryStatus}
          onUpdateStatus={updateQueryStatus}
        />
      </div>

      <div className="flex flex-wrap w-full">
        <div className="flex flex-row gap-[20px] w-full flex-wrap">
          <QueryNavBars
            setActiveTab={setActiveTab}
            activeTab={activeTab}
            isMediumDevice={isMediumDevice}
          />

          <div
            className={`${
              isMediumDevice ? "flex" : "flex-1"
            } border-1 border-border-color rounded-[20px] p-[20px] w-full`}
          >
            {activeTab === "queryDetails" && (
              <QueryDetailsSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "proposals" && (
              <ProposalsSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "mails" && (
              <MailsSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "followup" && (
              <FollowUpSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "supplierCommunication" && (
              <SupplierCommunicationSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "postSalesSupplier" && (
              <PostSalesSupplierSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "voucher" && (
              <VoucherSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "billing" && (
              <BillingSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
            {activeTab === "guestDocuments" && (
              <GuestDocumentSection
                queryDetails={queryDetails}
                refetchQueryDetails={fetchQueriesDetails}
              />
            )}
          </div>
        </div>
      </div>

      {editQuery && (
        <EditQuery
          onChange={() => setEditQuery(false)}
          branch={queryDetails?.branch}
          reFetchData={fetchQueriesDetails}
          defaultData={queryDetails}
        />
      )}
    </div>
  );
};

export default QueryDetails;
