import { useNavigate, useParams } from "react-router-dom";

import { useClientAccount } from "./hooks/useClientAccount";
import ClientFollowupsTable from "./components/ClientFollowupsTable";
import ClientQueriesTable from "./components/ClientQueriesTable";
import ClientInvoicesTable from "./components/ClientInvoicesTable";
import ClientDocumentsTable from "./components/ClientDocumentsTable";
import Button from "../../components/ui/Button";
import formatDate from "../../utils/formateDate";
import Loader from "../../components/minorComponent/Loader";

const ClientAccount = () => {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const { client, clientDetails, loading } = useClientAccount(clientId);

  return (
    <section className="flex w-full flex-col gap-[35px] ">
      <div className="flex flex-row justify-between items-center bg-white p-[10px] rounded-[20px]">
        <h1 className="text-text-primary font-medium font-outfit text-[32px]">
          Client Details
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
                  {client?.firstName} {client?.lastName}
                </h2>
                <p className="text-sm text-gray-500">
                  Type: Client | Created: {formatDate(client?.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-3">Client Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <span className="font-medium">Mobile:&nbsp;</span>
                  <span className="text-text-primary">{client?.mobile}</span>
                </div>
                <div>
                  <span className="font-medium">Email:&nbsp;</span>
                  <a
                    href={`mailto:${client?.email}`}
                    className="text-primary hover:underline"
                  >
                    {client?.email}
                  </a>
                </div>
                <div>
                  <span className="font-medium">City:&nbsp;</span>
                  <span className="text-text-primary">{client?.city}</span>
                </div>
              </div>
            </div>
          </div>

          <ClientFollowupsTable followups={clientDetails?.followups} />
          <ClientQueriesTable queries={clientDetails?.queries} />
          <ClientInvoicesTable invoices={clientDetails?.invoices} />
          <ClientDocumentsTable documents={clientDetails?.documents} />
        </>
      )}
    </section>
  );
};

export default ClientAccount;
