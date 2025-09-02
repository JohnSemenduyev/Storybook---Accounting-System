import React from "react";

interface Column<T> {
  id: string;
  header: string;
  accessor: keyof T;
  render?: (value: any, row: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: (row: T, index: number) => React.ReactNode;
  selectable?: {
    active: boolean;
  };
}

const Table = <T,>({ data, columns, actions, selectable }: TableProps<T>) => {
  return (
    <div className="w-full overflow-auto rounded-2xl border border-gray-200 shadow-xl bg-white h-[70vh] mt-14 lg:mt-0">
      <table className="min-w-[700px] w-full text-sm text-gray-800 border-separate border-spacing-0">
        <thead className="bg-[#004175] text-white text-xs sticky top-0 z-10">
          <tr>
            {selectable?.active && (
              <th className="px-4 py-2 pl-4 border-b border-gray-300 text-left">
                <input type="checkbox" />
              </th>
            )}
            {actions && (
              <th className="px-4 py-3 text-left border-b border-gray-300 whitespace-nowrap">
                Actions
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.id}
                className="px-4 py-2 text-left border-b border-gray-300 whitespace-nowrap"
              >
                <div className="flex items-center">
                  {col.header}
                  <div className="pl-1">
                    {" "}
                    <span>
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 512 512"
                        className="-mb-1 "
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M414 321.94 274.22 158.82a24 24 0 0 0-36.44 0L98 321.94c-13.34 15.57-2.28 39.62 18.22 39.62h279.6c20.5 0 31.56-24.05 18.18-39.62z"></path>
                      </svg>
                    </span>
                    <span>
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 512 512"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m98 190.06 139.78 163.12a24 24 0 0 0 36.44 0L414 190.06c13.34-15.57 2.28-39.62-18.22-39.62h-279.6c-20.5 0-31.56 24.05-18.18 39.62z"></path>
                      </svg>
                    </span>
                  </div>
                </div>
              </th>
            ))}
          </tr>
          <tr className="bg-white text-gray-700">
            {selectable?.active && (
              <td className="px-4 py-2 border-b text-left"></td>
            )}
            {actions && (
              <th className="px-4 py-2 border-b">
                {/* Leave empty for actions column */}
              </th>
            )}
            {columns.map((col) => (
              <th key={col.id} className="px-4 py-2 border-b text-left">
                <input
                  type="text"
                  placeholder={`Search ${col.header.toLowerCase()}`}
                  className="w-40 px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (actions ? 1 : 0)}
                className="p-6 text-center text-gray-400 italic border-b"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr
                key={i}
                className="hover:bg-blue-50 transition-colors border-t border-gray-100"
              >
                {selectable?.active && (
                  <td className="px-2 py-3 pl-4 w-[40px]">
                    <input type="checkbox" />
                  </td>
                )}
                {actions && (
                  <td className="px-4 py-3 border-b border-gray-100 whitespace-nowrap">
                    {actions(row, i)}
                  </td>
                )}
                {columns.map((col, j) => (
                  <td
                    key={j}
                    className="px-4 py-3 border-b border-gray-100 whitespace-nowrap"
                  >
                    {col.render
                      ? col.render(row[col.accessor], row)
                      : (row[col.accessor] as any)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
