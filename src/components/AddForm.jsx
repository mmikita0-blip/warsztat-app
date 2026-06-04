import { useState } from 'react'
import { ETAPY, ETAPY_ZABLOKOWANE_BEZ_ODPOW, TU_LIST, MODEL_LIST, EMPTY_FORM, todayISO } from '../constants'

const inp = (extra = {}) => ({
  width: "100%", padding: "8px 10px", borderRadius: 6,
  border: "1px solid #e2e8f0", fontSize: 13, outline: "none",
  background: "#fff", boxSizing: "border-box", ...extra,
})
const lbl = { fontSize: 11, fontWeight: 700, color: "#64748b", display: "block", marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.05em" }

export function AddForm({ onAdd, onClose }) {
  const [form, setForm]           = useState(EMPTY_FORM)
  const [modelCustom, setModelCustom] = useState(false)
  const [tuCustom,    setTuCustom]    = useState(false)
  const [saving,      setSaving]      = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async () => {
    if (!form.nr_rej.trim()) { alert("Podaj numer rejestracyjny"); return }
    const etap = (form.bez_odpow && ETAPY_ZABLOKOWANE_BEZ_ODPOW.has(form.etap))
      ? "kosztorys_weryf" : form.etap
    setSaving(true)
    try {
      await onAdd({ ...form, etap, created: todayISO() })
      setForm(EMPTY_FORM)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, marginBottom: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontWeight: 800, fontSize: 15, color: "#0f172a" }}>➕ Nowe zlecenie</span>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: 18 }}>✕</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
        <div>
          <label style={lbl}>Nr rejestracyjny *</label>
          <input style={inp()} value={form.nr_rej} onChange={e => set("nr_rej", e.target.value.toUpperCase())} placeholder="np. ZS123AB" />
        </div>
        <div>
          <label style={lbl}>Model</label>
          {modelCustom
            ? <input style={inp()} value={form.model} onChange={e => set("model", e.target.value.toUpperCase())} placeholder="Wpisz model" />
            : <select style={inp()} value={form.model} onChange={e => e.target.value === "INNE" ? setModelCustom(true) : set("model", e.target.value)}>
                <option value="">— wybierz —</option>
                {MODEL_LIST.map(m => <option key={m}>{m}</option>)}
              </select>}
        </div>
        <div>
          <label style={lbl}>Ubezpieczyciel (TU)</label>
          {tuCustom
            ? <input style={inp()} value={form.tu} onChange={e => set("tu", e.target.value.toUpperCase())} placeholder="Wpisz TU" />
            : <select style={inp()} value={form.tu} onChange={e => e.target.value === "INNE" ? setTuCustom(true) : set("tu", e.target.value)}>
                <option value="">— prywatna —</option>
                {TU_LIST.map(t => <option key={t}>{t}</option>)}
              </select>}
        </div>
        <div>
          <label style={lbl}>Miejsce naprawy</label>
          <select style={inp()} value={form.miejsce} onChange={e => set("miejsce", e.target.value)}>
            <option value="NOWOGARD">Nowogard</option>
            <option value="STRUGA">Struga</option>
          </select>
        </div>
        <div>
          <label style={lbl}>Etap</label>
          <select style={{ ...inp(), fontWeight: 600 }} value={form.etap} onChange={e => set("etap", e.target.value)}>
            {ETAPY.map(e => {
              const blocked = form.bez_odpow && ETAPY_ZABLOKOWANE_BEZ_ODPOW.has(e.id)
              return <option key={e.id} value={e.id} disabled={blocked}>{blocked ? `🚫 ${e.label}` : `${e.icon} ${e.label}`}</option>
            })}
          </select>
          {form.bez_odpow && ETAPY_ZABLOKOWANE_BEZ_ODPOW.has(form.etap) && (
            <div style={{ fontSize: 10, color: "#dc2626", marginTop: 3 }}>⚠️ Zostanie zmieniony na „Kosztorys po weryfikacji"</div>
          )}
        </div>
        <div>
          <label style={lbl}>Data przyjęcia</label>
          <input type="date" style={inp()} value={form.data_przyjecia} onChange={e => set("data_przyjecia", e.target.value)} />
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <label style={lbl}>Uwagi / opis</label>
          <input style={inp()} value={form.uwagi} onChange={e => set("uwagi", e.target.value)} placeholder="Dodatkowe informacje..." />
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, marginTop: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          {[
            { key: "kinto",           label: "KINTO",                  color: "#7c3aed" },
            { key: "dr",              label: "Zabrany dowód rejestr.",  color: "#dc2626" },
            { key: "laweta",          label: "Laweta",                 color: "#ea580c" },
            { key: "auto_zast_nasze", label: "🚙 Auto zast. NASZE",    color: "#0891b2" },
            { key: "auto_zast_tu",    label: "🚙 Auto zast. z TU",     color: "#0369a1" },
          ].map(({ key, label, color }) => (
            <label key={key} style={{ display: "flex", gap: 7, alignItems: "center", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
              <input type="checkbox" checked={form[key]} onChange={e => set(key, e.target.checked)} style={{ accentColor: color, width: 16, height: 16 }} />
              <span style={{ color: form[key] ? color : "#475569" }}>{label}</span>
            </label>
          ))}
          {form.dr && (
            <input style={{ ...inp(), width: 180, fontSize: 12 }} value={form.dr_note} onChange={e => set("dr_note", e.target.value)} placeholder="Notatka o DR..." />
          )}
        </div>

        {/* Brak odpowiedzialności – wyróżniony */}
        <div
          style={{
            display: "flex", alignItems: "center", gap: 8,
            background: form.bez_odpow ? "#fee2e2" : "#f8fafc",
            border: `2px solid ${form.bez_odpow ? "#dc2626" : "#e2e8f0"}`,
            borderRadius: 8, padding: "6px 14px", cursor: "pointer",
          }}
          onClick={() => set("bez_odpow", !form.bez_odpow)}
        >
          <input type="checkbox" checked={form.bez_odpow} onChange={e => set("bez_odpow", e.target.checked)} style={{ accentColor: "#dc2626", width: 16, height: 16, cursor: "pointer" }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: form.bez_odpow ? "#dc2626" : "#64748b" }}>⛔ Brak odpowiedzialności</span>
        </div>

        <button onClick={handleSubmit} disabled={saving} style={{
          marginLeft: "auto", background: "#0f172a", color: "#fff",
          border: "none", borderRadius: 8, padding: "9px 20px",
          fontSize: 13, fontWeight: 700, cursor: saving ? "wait" : "pointer",
          opacity: saving ? 0.7 : 1,
        }}>{saving ? "Zapisuję..." : "Dodaj zlecenie"}</button>
      </div>
    </div>
  )
}
