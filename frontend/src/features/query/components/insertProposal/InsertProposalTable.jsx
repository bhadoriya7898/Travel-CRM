// features/queries/components/InsertProposalTable.jsx
import TableLayout from "../../../../layout/TableLayout";
import Button from "../../../../components/ui/Button";

const InsertProposalTable = ({
  itineraries,
  columns,
  navigate,
  queryId,
  handleInsertItinerary,
  daysFromDate,
  formatDate,
}) => (
  <div>
    <TableLayout columns={columns}>
      {itineraries?.map((row) => (
        <tr
          onClick={() => navigate(`/itinerary-build/${row._id}`)}
          key={row._id}
          className="h-[30px] rounded-lg cursor-pointer"
        >
          {columns.map((col) => (
            <td
              key={col.key}
              className="text-sm text-text-primary align-top"
              onClick={(e) => {
                if (col.key === "Insert") e.stopPropagation();
              }}
            >
              {col.key === "Duration" ? (
                <h1>{daysFromDate(row?.startDate, row?.endDate)} Days</h1>
              ) : col.key === "Date" ? (
                <h1>{formatDate(row?.createdAt)}</h1>
              ) : col.key === "price" ? (
                <h1>{row?.priceDetails?.finalPrice || "N/A"}</h1>
              ) : col.key === "Insert" && queryId ? (
                <Button
                  className="bg-primary text-white"
                  onClick={() => handleInsertItinerary(row?._id)}
                >
                  + Insert
                </Button>
              ) : (
                row[col.key]
              )}
            </td>
          ))}
        </tr>
      ))}
    </TableLayout>
  </div>
);

export default InsertProposalTable;
