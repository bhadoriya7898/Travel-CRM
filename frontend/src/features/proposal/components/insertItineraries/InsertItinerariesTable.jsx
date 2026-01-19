// features/itineraries/components/InsertItinerariesTable.jsx
import { FaRegEye } from "react-icons/fa";
import { MdContentCopy } from "react-icons/md";
import { RiEditLine } from "react-icons/ri";
import Button from "../../../../components/ui/Button";
import TableLayout from "../../../../layout/TableLayout";

const InsertItinerariesTable = ({
  rows,
  columns,
  queryId,
  navigate,
  handleInsertItinerary,
  handleDuplicate,
  daysFromDate,
  formatDate,
}) => (
  <div>
    <TableLayout columns={columns}>
      {rows
        ?.slice()
        ?.reverse()
        ?.map((row) => (
          <tr key={row._id} className="h-[30px] rounded-lg">
            {columns.map((col) => (
              <td key={col.key} className="text-sm text-text-primary align-top">
                {col.key === "name" ? (
                  <span>{`${row.firstName} ${row.lastName}`}</span>
                ) : col.key === "Duration" ? (
                  <h1>{daysFromDate(row?.startDate, row?.endDate)} Days</h1>
                ) : col.key === "priceDetails" ? (
                  <h1>{row?.priceDetails?.finalPrice}</h1>
                ) : col.key === "date" ? (
                  <h1>{formatDate(row?.createdAt)}</h1>
                ) : col.key === "Edit" ? (
                  <Button className="bg-white">
                    <RiEditLine />
                  </Button>
                ) : col.key === "view" ? (
                  <Button
                    className="bg-white"
                    onClick={() => navigate(`/itinerary-build/${row?._id}`)}
                  >
                    <FaRegEye />
                  </Button>
                ) : col.key === "duplicate" ? (
                  <Button
                    className="bg-white"
                    onClick={() => handleDuplicate(row?._id)}
                  >
                    <MdContentCopy />
                  </Button>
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

export default InsertItinerariesTable;
