import EmptyData from "../assets/empty-data.svg?react"

export default function UniversalTable({ columns, data }) {
  return (
    <div className="overflow-x-auto relative">
      <table className="w-full text-xs">
        <thead className="bg-[#D2E1EC] border border-black/10">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="px-4 py-2 font-medium text-left text-gray-700 border-t border-b border-[rgba(0,0,0,0.1)]"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {columns.map((col, colIdx) => {
                  const value = row[col.key]

                  if (col.key === "no") {
                    return (
                      <td key={colIdx} className="px-4 py-3 text-gray-600">
                        {rowIndex + 1}
                      </td>
                    )
                  }

                  if (col.status) {
                    return (
                      <td key={colIdx} className="px-4 py-3 overflow-visible relative">
                        {col.status(value, row, rowIndex)}
                      </td>
                    )
                  }

                  if (col.photo) {
                    return (
                      <td key={colIdx} className="px-4 py-3">
                        {col.photo(value, row, rowIndex)}
                      </td>
                    )
                  }

                  if (col.key === "actions") {
                    return (
                      <td key={colIdx} className="px-2 py-3">
                        {col.action ? col.action(row, rowIndex) : null}
                      </td>
                    )
                  }

                  if (col.key === "tagihan") {
                    return (
                      <td key={colIdx} className="px-4 py-3">
                        {col.action ? col.action(row, value) : null}
                      </td>
                    )
                  }

                  return (
                    <td key={colIdx} className="px-4 py-3 text-gray-600">
                      {value}
                    </td>
                  )
                })}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="py-10">
                <div className="flex flex-col items-center gap-2">
                  <EmptyData className="w-20 h-20" />
                  <span className="text-gray-500">Tidak ada data</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
