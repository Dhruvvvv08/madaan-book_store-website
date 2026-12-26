/** Reference table that scrolls sideways inside its own box on small screens. */
export default function GuideTable({ caption, columns, rows }) {
  return (
    <div
      className="overflow-x-auto rounded-2xl border border-rule bg-white"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="w-full min-w-xl text-left text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-ink text-white">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-5 py-3.5 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="border-t border-rule align-top">
              <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                {first}
              </th>
              {rest.map((cell) => (
                <td key={cell} className="px-5 py-3.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
