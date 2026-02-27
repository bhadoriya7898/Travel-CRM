import TableLayout from "../../../layout/TableLayout";

const columns = [
  { key: "name", label: "Name" },
  { key: "totalQueries", label: "Top Queries" },
  { key: "confirmed", label: "Confirmed" },
];

const TopLeadSourcesTable = ({ rows }) => (
  <div className="flex flex-1 max-w-full sm:max-w-auto sm:min-w-[380px] min-h-[496px] flex-col gap-[15px] p-[10px] border-1 border-border-color rounded-[20px] bg-white min-w-0">
    <h1 className="font-outfit text-[32px] font-medium text-text-primary">
      Top Lead Sources
    </h1>
    <div className="h-full">
      <TableLayout className="h-full" columns={columns}>
        {rows?.length > 0 ? (
          rows.map((row, index) => (
            <tr
              key={`${row.id || row._id || index}`}
              className="h-[30px] rounded-lg"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={columns.length}
              className="text-center text-text-secondary font-medium"
            >
              No records found
            </td>
          </tr>
        )}
      </TableLayout>
    </div>
    <div></div>
  </div>
);

export default TopLeadSourcesTable;
