const TableLayout = ({ columns, children, className, variant = "classic" }) => {
  if (variant === "modern") {
    return (
      <div
        className={`w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full w-full text-sm text-left">
            <thead className="bg-primary/5 border-b border-gray-200 h-12">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="px-6 py-3 text-text-secondary text-center font-semibold font-outfit text-sm uppercase tracking-wider align-middle whitespace-nowrap first:text-left last:text-right"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {children}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-auto max-w-[100%] p-[17px] gap-[25px] rounded-[17px] bg-primary/5 ${className} `}
    >
      <table className="min-w-full w-full text-left border-separate border-spacing-y-[15px] border-spacing-x-[20px] ">
        <thead className="text-start border-b-2 border-border-color border-dashed h-[38px] ">
          <tr className="h-[21px]">
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-text-secondary text-start text-[17px] font-semibold font-outfit align-top"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="border-separate border-spacing-y-[15px]">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default TableLayout;
