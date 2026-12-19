export default function VariantStock({ variants, expanded = false }) {
  if (!variants?.length) return null;

  return (
    <details open={expanded} className="mt-2 text-xs text-gray-700">
      <summary className="cursor-pointer font-medium text-blue-800">
        Stock por talle y color ({variants.length})
      </summary>
      <div className="mt-2 max-h-64 max-w-md overflow-auto rounded border">
        <table className="w-full text-left">
          <thead className="sticky top-0 bg-gray-50">
            <tr>
              <th className="px-3 py-2">Talle</th>
              <th className="px-3 py-2">Color</th>
              <th className="px-3 py-2 text-right">Stock Haize</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {variants.map(({ _id, sku, size, color, stock }, index) => (
              <tr key={_id || sku || index}>
                <td className="px-3 py-2">{size || '—'}</td>
                <td className="px-3 py-2">{color || '—'}</td>
                <td className="px-3 py-2 text-right font-medium tabular-nums">
                  {stock === 0 ? <span className="text-red-700">0 · Agotado</span> : stock ?? 'Sin dato'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
