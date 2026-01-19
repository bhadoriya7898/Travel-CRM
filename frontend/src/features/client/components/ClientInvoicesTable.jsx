import TableLayout from "../../../layout/TableLayout";

const ClientInvoicesTable = ({ invoices }) => (
  <div className="flex flex-col bg-white p-[10px] rounded-[20px]">
    <h2 className="text-lg font-semibold mb-3">Invoice</h2>
    <TableLayout
      columns={[
        { label: "Invoice ID", key: "id" },
        { label: "Amount", key: "amount" },
        { label: "Received", key: "received" },
        { label: "Pending", key: "pending" },
        { label: "Date", key: "date" },
      ]}
    >
      {invoices?.map((row, idx) => (
        <tr key={idx}>
          <td>{row?.id}</td>
          <td>{row?.amount}</td>
          <td>{row?.received}</td>
          <td>{row?.pending}</td>
          <td>{row?.date}</td>
        </tr>
      ))}
    </TableLayout>
  </div>
);

export default ClientInvoicesTable;
