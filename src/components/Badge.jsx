export function Badge({ children, color, bg, small }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: small ? "1px 6px" : "3px 9px",
      borderRadius: 20, background: bg || "#f1f5f9", color: color || "#475569",
      fontSize: small ? 10 : 11, fontWeight: 700,
      border: `1px solid ${color || "#cbd5e1"}33`,
      whiteSpace: "nowrap", lineHeight: 1.6,
    }}>{children}</span>
  )
}
