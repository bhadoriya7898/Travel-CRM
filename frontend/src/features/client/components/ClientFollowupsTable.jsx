import TableLayout from "../../../layout/TableLayout";

const ClientFollowupsTable = ({ followups }) => (
  <div className="flex flex-col bg-white p-[10px] rounded-[20px]">
    <h2 className="text-lg font-semibold mb-3">Followups</h2>
    <TableLayout
      columns={[
        { label: "Details", key: "description" },
        { label: "Reminder", key: "reminderDate" },
        { label: "Status", key: "status" },
        { label: "Assigned", key: "assignedTo" },
      ]}
    >
      {followups?.map((row, idx) => (
        <tr key={idx}>
          <td>{row?.description}</td>
          <td>{row?.reminderDate}</td>
          <td>{row?.confirmed ? "Confirmed" : "Pending"}</td>
          <td>{`${row?.assignTo?.firstName} ${row?.assignTo?.lastName} (${row?.assignTo?.role?.name})`}</td>
        </tr>
      ))}
    </TableLayout>
  </div>
);

export default ClientFollowupsTable;
