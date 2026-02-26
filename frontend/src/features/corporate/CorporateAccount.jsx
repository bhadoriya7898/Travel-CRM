import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import Loader from "../../components/minorComponent/Loader";
import formatDate from "../../utils/formateDate";
import { useCorporateAccount } from "./hooks/useCorporateAccount";
import CorporateFollowupsTable from "./components/CorporateFollowupsTable";
import CorporateQueriesTable from "./components/CorporateQueriesTable";
import CorporateInvoicesTable from "./components/CorporateInvoicesTable";
import CorporateDocumentsTable from "./components/CorporateDocumentsTable";

const CorporateAccount = () => {
  const { corporateId } = useParams();
  const navigate = useNavigate();
  const { corporate, corporateDetails, loading } =
    useCorporateAccount(corporateId);

  return (
    <section className="flex w-full flex-col gap-[35px]">
      <div className="flex flex-row justify-between items-center bg-white p-[10px] rounded-[20px]">
        <h1 className="text-text-primary font-medium font-outfit text-[32px]">
          Corporate Details
        </h1>
        <Button onClick={() => navigate(-1)} className="bg-primary text-white">
          Back
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="flex flex-col bg-white p-[15px] rounded-[20px]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-semibold text-text-primary">
                  {corporate?.firstName} {corporate?.lastName}
                </h2>
                <p className="text-sm text-gray-500">
                  Type: Corporate | Created: {formatDate(corporate?.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-3">
                Corporate Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <span className="font-medium">Company:&nbsp;</span>
                  <span>
                    {corporate?.firstName} {corporate?.lastName}
                  </span>
                </div>
                <div>
                  <span className="font-medium">GST:&nbsp;</span>
                  <span>{corporate?.gst}</span>
                </div>
                <div>
                  <span className="font-medium">Mobile:&nbsp;</span>
                  <span>{corporate?.mobile}</span>
                </div>
                <div>
                  <span className="font-medium">Email:&nbsp;</span>
                  <a
                    href={`mailto:${corporate?.email}`}
                    className="text-primary hover:underline"
                  >
                    {corporate?.email}
                  </a>
                </div>
                <div>
                  <span className="font-medium">Mobile 2:&nbsp;</span>
                  <span>{corporate?.mobile2}</span>
                </div>
                <div>
                  <span className="font-medium">Email 2:&nbsp;</span>
                  <a
                    href={`mailto:${corporate?.email2}`}
                    className="text-primary hover:underline"
                  >
                    {corporate?.email2}
                  </a>
                </div>
                <div>
                  <span className="font-medium">City:&nbsp;</span>
                  <span>{corporate?.city}</span>
                </div>
                <div>
                  <span className="font-medium">Address:&nbsp;</span>
                  <span>{corporate?.address}</span>
                </div>
              </div>
            </div>
          </div>

          <CorporateFollowupsTable followups={corporateDetails?.followups} />
          <CorporateQueriesTable queries={corporateDetails?.queries} />
          <CorporateInvoicesTable invoices={corporateDetails?.invoices} />
          <CorporateDocumentsTable documents={corporateDetails?.documents} />
        </>
      )}
    </section>
  );
};

export default CorporateAccount;
