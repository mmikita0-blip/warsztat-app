export const ETAPY = [
  { id: "umowieni",          label: "Umówieni na naprawę",                  color: "#0369a1", bg: "#e0f2fe", icon: "📅" },
  { id: "kosztorys_do_wyk",  label: "Kosztorys do wykonania",               color: "#b45309", bg: "#fef3c7", icon: "📝" },
  { id: "kosztorys_trakcie", label: "Kosztorys w trakcie weryfikacji",       color: "#f59e0b", bg: "#fffbeb", icon: "⏳" },
  { id: "kosztorys_weryf",   label: "Kosztorys po weryfikacji",             color: "#7c3aed", bg: "#ede9fe", icon: "🔍" },
  { id: "gotowe_zamow",      label: "Gotowe do zamówienia części",          color: "#0891b2", bg: "#cffafe", icon: "🔧" },
  { id: "zamowiono_brak",    label: "Zamówiono – brak dostępności części",  color: "#6366f1", bg: "#eef2ff", icon: "📦" },
  { id: "gotowe_wywozu",     label: "Gotowe do wywozu",                     color: "#d97706", bg: "#fef9c3", icon: "🚗" },
  { id: "do_umowienia",      label: "Do umówienia",                         color: "#15803d", bg: "#dcfce7", icon: "🗓️" },
  { id: "w_naprawie_ng",     label: "W naprawie – Nowogard",                color: "#1d4ed8", bg: "#dbeafe", icon: "🏭" },
  { id: "w_naprawie_st",     label: "W naprawie – Struga",                  color: "#065f46", bg: "#d1fae5", icon: "🔩" },
]

export const ETAPY_ZABLOKOWANE_BEZ_ODPOW = new Set([
  "gotowe_zamow", "zamowiono_brak", "gotowe_wywozu",
  "do_umowienia", "w_naprawie_ng", "w_naprawie_st",
])

export const KINTO_TAB     = "kinto"
export const PRINT_TAB     = "print"
export const BEZ_ODPOW_TAB = "bez_odpow_tab"

export const TU_LIST = [
  "WARTA","PZU","ERGO HESTIA","ALLIANZ","UNIQA","COMPENSA",
  "LINK4","TUZ","TRASTI","PKO UBEZP.","WIENER","EUROINS",
  "EURONIS","SOGESSUR","GENERALI","INNE",
]

export const MODEL_LIST = [
  "AYGO","AYGO X","AURIS","AVENSIS","BZ4X","CAMRY","C-HR",
  "COROLLA","COROLLA CROSS","GR86","HIGHLANDER","HILUX","IQ",
  "LAND CRUISER","PROACE","PROACE CITY","RAV 4","YARIS","YARIS CROSS","INNE",
]

export const EMPTY_FORM = {
  nr_rej: "", model: "", tu: "",
  kinto: false, dr: false, dr_note: "", laweta: false,
  auto_zast_nasze: false, auto_zast_tu: false,
  bez_odpow: true,
  miejsce: "NOWOGARD",
  etap: "kosztorys_do_wyk",
  uwagi: "", data_przyjecia: "",
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}
