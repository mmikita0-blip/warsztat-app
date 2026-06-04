import { useMemo } from 'react'
import { ETAPY } from '../constants'
import { OrderCard } from './OrderCard'

export function KintoView({ orders, onUpdate, onDelete }) {
  const kintoOrders = useMemo(() => orders.filter(o => o.kinto), [orders])

  const byEtap = useMemo(() => {
    const map = {}
    ETAPY.forEach(e => { map[e.id] = [] })
    kintoOrders.forEach(o => { if (map[o.etap] !== undefined) map[o.etap].push(o) })
    return map
  }, [kintoOrders])

  const byTU = useMemo(() => {
    const map = {}
    kintoOrders.forEach(o => { const tu = o.tu || "Brak TU"; map[tu] = (map[tu] || 0) + 1 })
    return Object.entries(map).sort((a, b) => b[1] - a[1])
  }, [kintoOrders])

  const nowogard = kintoOrders.filter(o => o.miejsce === "NOWOGARD").length
  const struga   = kintoOrders.filter(o => o.miejsce === "STRUGA").length

  return (
    <div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {[
          { label: "Łącznie KINTO", value: kintoOrders.length, bg: "#7c3aed" },
          { label: "Nowogard",      value: nowogard,            bg: "#1d4ed8" },
          { label: "Struga",        value: struga,              bg: "#065f46" },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, color: "#fff", borderRadius: 10, padding: "12px 20px", minWidth: 100, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 900 }}>{s.value}</div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", opacity: 0.85 }}>{s.label}</div>
          </div>
        ))}
        {byTU.map(([tu, count]) => (
          <div key={tu} style={{ background: "#fff", border: "2px solid #7c3aed33", borderRadius: 10, padding: "12px 16px", minWidth: 90, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#7c3aed" }}>{count}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>{tu}</div>
          </div>
        ))}
      </div>

      {ETAPY.map(etap => {
        const list = byEtap[etap.id] || []
        if (!list.length) return null
        return (
          <div key={etap.id} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 16 }}>{etap.icon}</span>
              <span style={{ fontWeight: 800, fontSize: 13, color: etap.color }}>{etap.label}</span>
              <span style={{ background: etap.bg, color: etap.color, borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 800 }}>{list.length}</span>
            </div>
            <div style={{ columns: "2 340px", gap: 10 }}>
              {list.map(order => (
                <div key={order.id} style={{ breakInside: "avoid", marginBottom: 8 }}>
                  <OrderCard order={order} etap={etap} onDelete={onDelete} onUpdate={onUpdate} />
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {!kintoOrders.length && (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#94a3b8", fontSize: 14 }}>Brak zleceń KINTO</div>
      )}
    </div>
  )
}
