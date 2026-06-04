import { useState, useMemo } from 'react'
import { useOrders } from './useOrders'
import { ETAPY, KINTO_TAB, PRINT_TAB, BEZ_ODPOW_TAB } from './constants'
import { OrderCard }    from './components/OrderCard'
import { AddForm }      from './components/AddForm'
import { KintoView }    from './components/KintoView'
import { BezOdpowView } from './components/BezOdpowView'
import { PrintView }    from './components/PrintView'

const processEtapy  = ETAPY.filter(e => !e.id.startsWith("w_naprawie"))
const locationEtapy = ETAPY.filter(e => e.id.startsWith("w_naprawie"))

function TabBtn({ etap, active, count, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: "8px 14px", borderRadius: 8,
      border: `2px solid ${active ? etap.color : "#e2e8f0"}`,
      background: active ? etap.color : "#fff",
      color: active ? "#fff" : etap.color,
      fontSize: 11, fontWeight: 700, cursor: "pointer",
      display: "flex", alignItems: "center", gap: 6,
      whiteSpace: "nowrap", transition: "all 0.15s",
    }}>
      <span>{etap.icon}</span>
      <span>{etap.label}</span>
      <span style={{
        background: active ? "rgba(255,255,255,0.3)" : etap.bg,
        color: active ? "#fff" : etap.color,
        borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 800,
      }}>{count}</span>
    </button>
  )
}

function SpecialTabBtn({ label, icon, color, bg, active, count, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: "8px 14px", borderRadius: 8,
      border: `2px solid ${active ? color : "#e2e8f0"}`,
      background: active ? color : "#fff",
      color: active ? "#fff" : color,
      fontSize: 11, fontWeight: 700, cursor: "pointer",
      display: "flex", alignItems: "center", gap: 6,
      whiteSpace: "nowrap", transition: "all 0.15s",
      boxShadow: active ? `0 0 0 3px ${color}33` : "none",
    }}>
      <span>{icon}</span>
      <span>{label}</span>
      {count != null && (
        <span style={{
          background: active ? "rgba(255,255,255,0.3)" : bg,
          color: active ? "#fff" : color,
          borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 800,
        }}>{count}</span>
      )}
    </button>
  )
}

export default function App() {
  const { orders, loading, error, addOrder, updateOrder, deleteOrder } = useOrders()

  const [activeTab,      setActiveTab]      = useState(ETAPY[0].id)
  const [showForm,       setShowForm]       = useState(false)
  const [search,         setSearch]         = useState("")
  const [filterKinto,    setFilterKinto]    = useState(false)
  const [filterDR,       setFilterDR]       = useState(false)
  const [filterLaweta,   setFilterLaweta]   = useState(false)
  const [filterMiejsce,  setFilterMiejsce]  = useState("")

  const isKintoTab    = activeTab === KINTO_TAB
  const isPrintTab    = activeTab === PRINT_TAB
  const isBezOdpowTab = activeTab === BEZ_ODPOW_TAB
  const isSpecialTab  = isKintoTab || isPrintTab || isBezOdpowTab
  const currentEtap   = ETAPY.find(e => e.id === activeTab)

  const tabCounts = useMemo(() => {
    const c = {}
    ETAPY.forEach(e => { c[e.id] = orders.filter(o => o.etap === e.id).length })
    return c
  }, [orders])

  const kintoCount    = useMemo(() => orders.filter(o => o.kinto).length,     [orders])
  const bezOdpowCount = useMemo(() => orders.filter(o => o.bez_odpow).length, [orders])

  const tabOrders = useMemo(() => orders.filter(o => {
    if (o.etap !== activeTab) return false
    if (filterKinto  && !o.kinto)  return false
    if (filterDR     && !o.dr)     return false
    if (filterLaweta && !o.laweta) return false
    if (filterMiejsce && o.miejsce !== filterMiejsce) return false
    if (search) {
      const q = search.toLowerCase()
      return o.nr_rej?.toLowerCase().includes(q) || o.model?.toLowerCase().includes(q) ||
             o.tu?.toLowerCase().includes(q)     || o.uwagi?.toLowerCase().includes(q)
    }
    return true
  }), [orders, activeTab, search, filterKinto, filterDR, filterLaweta, filterMiejsce])

  if (error) return (
    <div style={{ padding: 40, textAlign: "center", color: "#dc2626" }}>
      <div style={{ fontSize: 20, fontWeight: 700 }}>⚠️ Błąd połączenia z bazą danych</div>
      <div style={{ marginTop: 8, fontSize: 13 }}>{error}</div>
    </div>
  )

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#f0f4f8", minHeight: "100vh" }}>

      {/* HEADER */}
      <div style={{ background: "#0f172a", padding: "14px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Stacja Obsługi Toyota</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.02em" }}>
              🔧 Zarządzanie Zleceniami
              {loading && <span style={{ fontSize: 11, color: "#64748b", marginLeft: 10, fontWeight: 400 }}>⏳ Ładowanie...</span>}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Wskaźnik live */}
            <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#22c55e" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              Na żywo
            </div>
            <button onClick={() => setShowForm(f => !f)} style={{
              background: showForm ? "#334155" : "#3b82f6", color: "#fff",
              border: "none", borderRadius: 8, padding: "9px 18px",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>
              {showForm ? "✕ Zamknij" : "＋ Nowe zlecenie"}
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 20px", maxWidth: 1400 }}>

        {showForm && <AddForm onAdd={addOrder} onClose={() => setShowForm(false)} />}

        {/* ZAKŁADKI */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 4 }}>
            {processEtapy.map(etap => (
              <TabBtn key={etap.id} etap={etap} active={activeTab === etap.id} count={tabCounts[etap.id]} onClick={() => setActiveTab(etap.id)} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {locationEtapy.map(etap => (
              <TabBtn key={etap.id} etap={etap} active={activeTab === etap.id} count={tabCounts[etap.id]} onClick={() => setActiveTab(etap.id)} />
            ))}
            <div style={{ marginLeft: 8, display: "flex", gap: 4 }}>
              <SpecialTabBtn label="KINTO"       icon="🟣" color="#7c3aed" bg="#ede9fe" active={isKintoTab}    count={kintoCount}    onClick={() => setActiveTab(KINTO_TAB)} />
              <SpecialTabBtn label="Brak odpow." icon="⛔" color="#dc2626" bg="#fee2e2" active={isBezOdpowTab} count={bezOdpowCount} onClick={() => setActiveTab(BEZ_ODPOW_TAB)} />
              <SpecialTabBtn label="Drukuj"      icon="🖨️" color="#334155" bg="#f1f5f9" active={isPrintTab}    count={null}          onClick={() => setActiveTab(PRINT_TAB)} />
            </div>
          </div>
        </div>

        {/* FILTRY */}
        {!isSpecialTab && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14, alignItems: "center" }}>
            <input type="text" placeholder="🔍 Szukaj nr rej., modelu, TU..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ padding: "7px 12px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, width: 240, outline: "none", background: "#fff" }}
            />
            <select value={filterMiejsce} onChange={e => setFilterMiejsce(e.target.value)}
              style={{ padding: "7px 12px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12, background: "#fff", cursor: "pointer" }}>
              <option value="">Wszystkie miejsca</option>
              <option value="NOWOGARD">Nowogard</option>
              <option value="STRUGA">Struga</option>
            </select>
            {[
              { key: "filterKinto",  set: setFilterKinto,  val: filterKinto,  color: "#7c3aed", label: "Tylko KINTO" },
              { key: "filterDR",     set: setFilterDR,     val: filterDR,     color: "#dc2626", label: "Zabrany DR" },
              { key: "filterLaweta", set: setFilterLaweta, val: filterLaweta, color: "#ea580c", label: "🚛 Laweta" },
            ].map(f => (
              <label key={f.key} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                <input type="checkbox" checked={f.val} onChange={e => f.set(e.target.checked)} style={{ accentColor: f.color, width: 14, height: 14 }} />
                <span style={{ color: f.val ? f.color : "#475569" }}>{f.label}</span>
              </label>
            ))}
            <span style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>
              {tabOrders.length} {tabOrders.length === 1 ? "zlecenie" : "zleceń"}
            </span>
          </div>
        )}

        {/* ZAWARTOŚĆ */}
        {isPrintTab ? (
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, border: "1px solid #e2e8f0" }}>
            <PrintView orders={orders} />
          </div>
        ) : isBezOdpowTab ? (
          <div style={{ background: "#fff5f5", borderRadius: 12, padding: 16, border: "1px solid #dc262622" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 22 }}>⛔</span>
              <span style={{ fontWeight: 800, fontSize: 16, color: "#dc2626" }}>Brak odpowiedzialności – wszystkie zlecenia</span>
            </div>
            <BezOdpowView orders={orders} onUpdate={updateOrder} onDelete={deleteOrder} />
          </div>
        ) : isKintoTab ? (
          <div style={{ background: "#f5f3ff", borderRadius: 12, padding: 16, border: "1px solid #7c3aed22" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 22 }}>🟣</span>
              <span style={{ fontWeight: 800, fontSize: 16, color: "#7c3aed" }}>KINTO – wszystkie zlecenia w obsłudze</span>
            </div>
            <KintoView orders={orders} onUpdate={updateOrder} onDelete={deleteOrder} />
          </div>
        ) : (
          <div style={{ background: currentEtap.bg + "55", borderRadius: 12, padding: 16, border: `1px solid ${currentEtap.color}22`, minHeight: 200 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 20 }}>{currentEtap.icon}</span>
              <span style={{ fontWeight: 800, fontSize: 15, color: currentEtap.color }}>{currentEtap.label}</span>
            </div>
            {loading ? (
              <div style={{ textAlign: "center", padding: "32px 0", color: "#94a3b8" }}>⏳ Ładowanie zleceń...</div>
            ) : tabOrders.length === 0 ? (
              <div style={{ textAlign: "center", padding: "32px 0", color: "#94a3b8", fontSize: 13 }}>
                Brak zleceń w tej kategorii {(search || filterKinto || filterDR || filterLaweta || filterMiejsce) && "(sprawdź filtry)"}
              </div>
            ) : (
              <div style={{ columns: "2 360px", gap: 12 }}>
                {tabOrders.map(order => (
                  <div key={order.id} style={{ breakInside: "avoid", marginBottom: 8 }}>
                    <OrderCard order={order} etap={currentEtap} onDelete={deleteOrder} onUpdate={updateOrder} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PODSUMOWANIE */}
        <div style={{ marginTop: 16, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ETAPY.map(e => (
            <div key={e.id} onClick={() => setActiveTab(e.id)} style={{ background: "#fff", borderRadius: 8, padding: "7px 12px", border: `1px solid ${e.color}33`, display: "flex", alignItems: "center", gap: 7, cursor: "pointer" }}>
              <span>{e.icon}</span>
              <span style={{ fontSize: 17, fontWeight: 800, color: e.color }}>{tabCounts[e.id]}</span>
              <span style={{ fontSize: 9, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", maxWidth: 70, lineHeight: 1.3 }}>{e.label}</span>
            </div>
          ))}
          <div style={{ background: "#0f172a", borderRadius: 8, padding: "7px 14px", display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#f8fafc" }}>{Object.values(tabCounts).reduce((a, b) => a + b, 0)}</span>
            <span style={{ fontSize: 9, color: "#64748b", fontWeight: 600, textTransform: "uppercase" }}>Łącznie</span>
          </div>
        </div>

      </div>
    </div>
  )
}
