import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import Loader from "../../components/minorComponent/Loader";
import formatDate from "../../utils/formateDate";
import { useAgentAccount } from "./hooks/useAgentAccount";
import AgentFollowupsTable from "./components/AgentFollowupsTable";
import AgentQueriesTable from "./components/AgentQueriesTable";
import AgentInvoicesTable from "./components/AgentInvoicesTable";
import AgentDocumentsTable from "./components/AgentDocumentsTable";

const AgentAccount = () => {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const { agent, agentDetails, loading } = useAgentAccount(agentId);

  return (
    <section className="flex w-full flex-col gap-[35px]">
      <div className="flex flex-row justify-between items-center bg-white p-[10px] rounded-[20px]">
        <h1 className="text-text-primary font-medium font-outfit text-[32px]">
          Agent Details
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
                  {agent?.firstName} {agent?.lastName}
                </h2>
                <p className="text-sm text-gray-500">
                  Type: Agent | Created: {formatDate(agent?.createdAt)}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-3">Agent Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <span className="font-medium">Company:&nbsp;</span>
                  <span>{agent?.company}</span>
                </div>
                <div>
                  <span className="font-medium">GST:&nbsp;</span>
                  <span>{agent?.gst}</span>
                </div>
                <div>
                  <span className="font-medium">Mobile:&nbsp;</span>
                  <span>{agent?.mobile}</span>
                </div>
                <div>
                  <span className="font-medium">Email:&nbsp;</span>
                  <a
                    href={`mailto:${agent?.email}`}
                    className="text-primary hover:underline"
                  >
                    {agent?.email}
                  </a>
                </div>
                <div>
                  <span className="font-medium">City:&nbsp;</span>
                  <span>{agent?.city}</span>
                </div>
              </div>
            </div>
          </div>

          <AgentFollowupsTable followups={agentDetails?.followups} />
          <AgentQueriesTable queries={agentDetails?.queries} />
          <AgentInvoicesTable invoices={agentDetails?.invoices} />
          <AgentDocumentsTable documents={agentDetails?.documents} />
        </>
      )}
    </section>
  );
};

export default AgentAccount;
