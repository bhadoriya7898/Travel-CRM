import TableLayout from "../../../layout/TableLayout";

const CorporateDocumentsTable = ({ documents }) => (
  <div className="flex flex-col bg-white p-[10px] rounded-[20px]">
    <h2 className="text-lg font-semibold mb-3">Documents</h2>
    <TableLayout
      columns={[
        { label: "First Name", key: "firstName" },
        { label: "Last Name", key: "lastName" },
        { label: "Gender", key: "gender" },
        { label: "Date of Birth", key: "dateOfBirth" },
        { label: "Action", key: "action" },
      ]}
    >
      {documents?.length > 0 ? (
        documents.map((row, idx) => (
          <tr key={idx}>
            <td>{row?.firstName}</td>
            <td>{row?.lastName}</td>
            <td>{row?.gender}</td>
            <td>{row?.dateOfBirth}</td>
            <td>{row?.action}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={5} className="text-center text-gray-500 py-3">
            No Documents Found
          </td>
        </tr>
      )}
    </TableLayout>
  </div>
);

export default CorporateDocumentsTable;
