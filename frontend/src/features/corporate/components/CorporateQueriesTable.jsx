import TableLayout from "../../../layout/TableLayout";
import formatDate from "../../../utils/formateDate";

const CorporateQueriesTable = ({ queries }) => (
  <div className="flex flex-col bg-white p-[10px] rounded-[20px]">
    <h2 className="text-lg font-semibold mb-3">Queries</h2>
    <TableLayout
      columns={[
        { label: "ID", key: "id" },
        { label: "Destination", key: "destination" },
        { label: "From", key: "from" },
        { label: "To", key: "to" },
        { label: "Status", key: "status" },
        { label: "Date", key: "date" },
      ]}
    >
      {queries?.length > 0 ? (
        queries.map((row, idx) => (
          <tr key={idx}>
            <td>{row?.id}</td>
            <td>{row?.destination}</td>
            <td>{formatDate(row?.from)}</td>
            <td>{formatDate(row?.to)}</td>
            <td>{row?.status}</td>
            <td>{formatDate(row?.date)}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={6} className="text-center text-gray-500 py-3">
            No Queries Found
          </td>
        </tr>
      )}
    </TableLayout>
  </div>
);

export default CorporateQueriesTable;
