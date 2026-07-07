// Plot-size vs price table for a colony detail page.
export default function PricingTable({ rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-accent-deep text-bg-primary">
            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-eyebrow">Plot Size</th>
            <th className="px-5 py-4 text-xs font-semibold uppercase tracking-eyebrow">Dimensions</th>
            <th className="hidden px-5 py-4 text-xs font-semibold uppercase tracking-eyebrow sm:table-cell">Facing</th>
            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-eyebrow">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-bg-primary">
          {rows.map((row, i) => (
            <tr key={i} className="transition-colors duration-200 hover:bg-bg-secondary/60">
              <td className="nums px-5 py-4 font-medium text-ink-primary">{row.size}</td>
              <td className="nums px-5 py-4 text-ink-secondary">{row.dimension}</td>
              <td className="hidden px-5 py-4 text-ink-secondary sm:table-cell">{row.facing}</td>
              <td className="nums px-5 py-4 text-right font-serif text-lg text-accent-deep">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
