import { useMemo } from 'react'
import { ETAPY } from '../constants'

export function PrintView({ orders }) {
  const today = new Date().toLocaleDateString('pl-PL')

  const byEtap = useMemo(() => {
    const map = {}
    ETAPY.forEach(e => { map[e.id] = [] })
    orders.forEach(o => { if (map[o.etap] !== undefined) map[o.etap].push(o) })
    return map
  }, [orders])

  const maxRows = Math.max(...ETAPY.map(e => byEtap[e.id].length), 0)

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }} className="no-print">
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#0f172a" }}>🖨️ Podgląd wydruku – tabela zbiorcza</div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Kolumny = etapy · Wiersze = numery rejestracyjne</div>
        </div>
        <button onClick={() => window.print()} style={{
          background: "#0f172a", color: "#fff", border: "none",
          borderRadius: 8, padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>🖨️ Drukuj / Zapisz PDF</button>
      </div>

      <style>{`@media print { .no-print { display: none !important; } body { background: white; } }`}</style>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 11, tableLayout: "fixed", border: "2px solid #1e293b" }}>
          <thead>
            <tr>
              <td colSpan={ETAPY.length} style={{ padding: "8px 12px", background: "#0f172a", color: "#fff", fontWeight: 800, fontSize: 13, textAlign: "center" }}>
                Harmonogram napraw – {today}
              </td>
            </tr>
            <tr>
              {ETAPY.map(col => (
                <th key={col.id} style={{
                  padding: "7px 6px", background: col.color, color: "#fff",
                  fontWeight: 800, fontSize: 9, textTransform: "uppercase",
                  letterSpacing: "0.04em", textAlign: "center",
                  border: "1px solid #fff", width: `${100 / ETAPY.length}%`, lineHeight: 1.3,
                }}>
                  <div style={{ fontSize: 14, marginBottom: 2 }}>{col.icon}</div>
                  {col.label}
                  <div style={{ marginTop: 3, fontSize: 11, fontWeight: 900, background: "rgba(255,255,255,0.25)", borderRadius: 10, padding: "1px 0", display: "inline-block", minWidth: 22 }}>
                    {byEtap[col.id].length}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.max(maxRows, 1) }).map((_, rowIdx) => (
              <tr key={rowIdx} style={{ background: rowIdx % 2 === 0 ? "#fff" : "#f8fafc" }}>
                {ETAPY.map(col => {
                  const order = byEtap[col.id][rowIdx]
                  return (
                    <td key={col.id} style={{ padding: "4px 6px", border: `1px solid ${col.color}33`, verticalAlign: "middle" }}>
                      {order ? (
                        <span style={{ fontFamily: "monospace", fontWeight: 800, fontSize: 11, color: "#0f172a", letterSpacing: "0.03em" }}>
                          {order.nr_rej}
                        </span>
                      ) : null}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              {ETAPY.map(col => (
                <td key={col.id} style={{ padding: "5px 6px", background: col.bg, borderTop: `2px solid ${col.color}`, fontWeight: 800, fontSize: 10, color: col.color, textAlign: "center" }}>
                  ŁĄCZNIE: {byEtap[col.id].length}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
