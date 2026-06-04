import { useState } from 'react'
import { Badge } from './Badge'
import { ETAPY, ETAPY_ZABLOKOWANE_BEZ_ODPOW } from '../constants'

const inp = (extra = {}) => ({
  padding: "4px 8px", borderRadius: 6, border: "1px solid #e2e8f0",
  fontSize: 11, outline: "none", background: "#fff", ...extra,
})

export function OrderCard({ order, etap, onDelete, onUpdate }) {
  const [editDate,    setEditDate]    = useState(false)
  const [editEtap,    setEditEtap]    = useState(false)
  const [editMiejsce, setEditMiejsce] = useState(false)
  const [saving,      setSaving]      = useState(false)

  const currentEtap = ETAPY.find(e => e.id === order.etap) || etap

  const update = async (patch) => {
    setSaving(true)
    try { await onUpdate(order.id, patch) } finally { setSaving(false) }
  }

  const dateLabel = order.createdAt?.toDate
    ? order.createdAt.toDate().toLocaleDateString('pl-PL')
    : order.created || ''

  return (
    <div style={{
      background: "#fff",
      border: `1px solid ${currentEtap.color}33`,
      borderLeft: `4px solid ${currentEtap.color}`,
      borderRadius: 8, padding: "10px 12px", marginBottom: 8,
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      opacity: saving ? 0.6 : 1, transition: "opacity 0.2s",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "baseline", marginBottom: 3 }}>
            <span style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 900, color: "#0f172a", letterSpacing: "0.04em" }}>
              {order.nr_rej}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>{order.model}</span>
            {dateLabel && (
              <span style={{ fontSize: 10, color: "#94a3b8" }}>📋 {dateLabel}</span>
            )}
          </div>

          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center", marginBottom: 3 }}>
            {order.tu           && <Badge color="#fff"    bg="#334155" small>{order.tu}</Badge>}
            {order.kinto        && <Badge color="#7c3aed" bg="#ede9fe" small>KINTO</Badge>}
            {order.dr           && <Badge color="#dc2626" bg="#fee2e2" small>📄 DR</Badge>}
            {order.bez_odpow    && <Badge color="#dc2626" bg="#fecaca" small>⛔ BRAK ODPOW.</Badge>}
            {order.laweta       && <Badge color="#ea580c" bg="#ffedd5" small>🚛 LAWETA</Badge>}
            {order.auto_zast_nasze && <Badge color="#0891b2" bg="#e0f2fe" small>🚙 Zast. NASZE</Badge>}
            {order.auto_zast_tu    && <Badge color="#0369a1" bg="#dbeafe" small>🚙 Zast. TU</Badge>}
            <Badge
              color={order.miejsce === "NOWOGARD" ? "#1d4ed8" : "#065f46"}
              bg   ={order.miejsce === "NOWOGARD" ? "#dbeafe" : "#d1fae5"}
              small
            >{order.miejsce}</Badge>
          </div>

          {order.dr_note && order.dr_note !== "TAK" && (
            <div style={{ fontSize: 10, color: "#dc2626", marginBottom: 3 }}>⚠️ {order.dr_note}</div>
          )}
          {order.uwagi && (
            <div style={{ fontSize: 11, color: "#475569", lineHeight: 1.5, marginTop: 2 }}>{order.uwagi}</div>
          )}
        </div>

        <button
          onClick={() => onDelete(order.id)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#cbd5e1", fontSize: 14, padding: "2px 4px", borderRadius: 4, flexShrink: 0 }}
          onMouseOver={e => e.target.style.color = "#ef4444"}
          onMouseOut ={e => e.target.style.color = "#cbd5e1"}
        >✕</button>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8, borderTop: "1px solid #f1f5f9", paddingTop: 8, alignItems: "center" }}>

        {/* Brak odpowiedzialności toggle */}
        <button
          onClick={() => update({ bez_odpow: !order.bez_odpow })}
          style={{
            fontSize: 10, padding: "3px 10px", borderRadius: 20, cursor: "pointer", fontWeight: 700,
            border: `2px solid ${order.bez_odpow ? "#dc2626" : "#e2e8f0"}`,
            background: order.bez_odpow ? "#fee2e2" : "#f8fafc",
            color: order.bez_odpow ? "#dc2626" : "#94a3b8",
          }}
        >⛔ Brak odpow. {order.bez_odpow ? "✓" : ""}</button>

        {/* Zmiana etapu */}
        {editEtap ? (
          <select autoFocus style={inp({ minWidth: 180 })}
            value={order.etap}
            onChange={e => { update({ etap: e.target.value }); setEditEtap(false) }}
            onBlur={() => setEditEtap(false)}
          >
            {ETAPY.map(e => {
              const blocked = order.bez_odpow && ETAPY_ZABLOKOWANE_BEZ_ODPOW.has(e.id)
              return <option key={e.id} value={e.id} disabled={blocked}>{blocked ? `🚫 ${e.label}` : `${e.icon} ${e.label}`}</option>
            })}
          </select>
        ) : (
          <button onClick={() => setEditEtap(true)} style={{
            fontSize: 10, padding: "3px 8px", borderRadius: 20, cursor: "pointer", fontWeight: 700,
            background: currentEtap.bg, color: currentEtap.color, border: `1px solid ${currentEtap.color}44`,
          }}>{currentEtap.icon} {currentEtap.label} ✎</button>
        )}

        {/* Zmiana miejsca */}
        {editMiejsce ? (
          <select autoFocus style={inp()}
            value={order.miejsce}
            onChange={e => { update({ miejsce: e.target.value }); setEditMiejsce(false) }}
            onBlur={() => setEditMiejsce(false)}
          >
            <option value="NOWOGARD">Nowogard</option>
            <option value="STRUGA">Struga</option>
          </select>
        ) : (
          <button onClick={() => setEditMiejsce(true)} style={{
            fontSize: 10, padding: "3px 8px", borderRadius: 20, cursor: "pointer", fontWeight: 700,
            background: order.miejsce === "NOWOGARD" ? "#dbeafe" : "#d1fae5",
            color: order.miejsce === "NOWOGARD" ? "#1d4ed8" : "#065f46",
            border: "1px solid currentColor",
          }}>📍 {order.miejsce} ✎</button>
        )}

        {/* Data przyjęcia */}
        {editDate ? (
          <input type="date" autoFocus style={inp()}
            value={order.data_przyjecia || ""}
            onChange={e => update({ data_przyjecia: e.target.value })}
            onBlur={() => setEditDate(false)}
          />
        ) : (
          <button onClick={() => setEditDate(true)} style={{
            fontSize: 10, padding: "3px 8px", borderRadius: 20, cursor: "pointer", fontWeight: 700,
            background: order.data_przyjecia ? "#f0fdf4" : "#f8fafc",
            color: order.data_przyjecia ? "#15803d" : "#94a3b8",
            border: `1px solid ${order.data_przyjecia ? "#86efac" : "#e2e8f0"}`,
          }}>📆 {order.data_przyjecia || "Ustaw datę przyjęcia"} {order.data_przyjecia ? "✎" : "+"}</button>
        )}
      </div>
    </div>
  )
}
