import TableLayout from "../../../layout/TableLayout";

const AgentFollowupsTable = ({ followups }) => (
  <div className="flex flex-col bg-white p-[10px] rounded-[20px]">
    <h2 className="text-lg font-semibold mb-3">Followup&apos;s</h2>
    <TableLayout
      columns={[
        { label: "Query ID", key: "id" },
        { label: "Details", key: "detail" },
        { label: "Reminder", key: "reminder" },
        { label: "Status", key: "status" },
        { label: "Assigned", key: "assigned" },
      ]}
    >
      {followups?.length > 0 ? (
        followups.map((row, idx) => (
          <tr key={idx}>
            <td>{row?.id}</td>
            <td>{row?.description}</td>
            <td>{row?.reminderDate}</td>
            <td>{row?.confirmed ? "Confirmed" : "Pending"}</td>
            <td>{`${row?.assignTo?.firstName} ${row?.assignTo?.lastName} (${row?.assignTo?.role?.name})`}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="5" className="text-center text-gray-500 py-3">
            No Followup Found
          </td>
        </tr>
      )}
    </TableLayout>
  </div>
);

export default AgentFollowupsTable;
