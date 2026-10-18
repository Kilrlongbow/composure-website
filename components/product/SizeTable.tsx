// Garment measurements for tops, in centimetres. Placeholder figures until
// final grading from the manufacturer.
const rows = [
  { size: "XS", chest: 58, length: 66, sleeve: 58 },
  { size: "S", chest: 61, length: 68, sleeve: 59 },
  { size: "M", chest: 64, length: 70, sleeve: 60 },
  { size: "L", chest: 67, length: 72, sleeve: 61 },
  { size: "XL", chest: 70, length: 74, sleeve: 62 },
  { size: "XXL", chest: 73, length: 76, sleeve: 63 },
];

export function SizeTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[22rem] text-left text-sm tabular-nums">
        <caption className="sr-only">Garment measurements in centimetres</caption>
        <thead>
          <tr className="border-b border-ink/20">
            {["Size", "½ Chest", "Length", "Sleeve"].map((h) => (
              <th key={h} scope="col" className="eyebrow py-3 pr-4 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.size} className="border-b border-ink/10">
              <th scope="row" className="py-3 pr-4 font-medium">
                {r.size}
              </th>
              <td className="py-3 pr-4">{r.chest}</td>
              <td className="py-3 pr-4">{r.length}</td>
              <td className="py-3 pr-4">{r.sleeve}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-stone-dark">Measured flat, in centimetres. Tolerance ±1.5 cm.</p>
    </div>
  );
}
