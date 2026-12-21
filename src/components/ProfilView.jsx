export default function ProfilView({ ctx, onLogout }) {
  return (
    <section
      style={{
        background: "#ffffff",
        border: "1px solid #e5dce0",
        borderRadius: 16,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <h2 style={{ margin: 0, color: "#4a1026", fontSize: 18 }}>Profil</h2>
      <div style={{ fontSize: 13, color: "#443d42", lineHeight: 1.6 }}>
        <div><strong>ID Entitas:</strong> {ctx?.entityId || "pel-guest"}</div>
        <div><strong>Peran:</strong> {ctx?.role || "customer"}</div>
        <div><strong>Status Akun:</strong> {ctx?.accountStatus || "active"}</div>
        <div><strong>Wilayah:</strong> {ctx?.operatingDistrict || "Kabupaten Pandeglang"}</div>
      </div>
      {onLogout && (
        <button
          type="button"
          onClick={onLogout}
          style={{
            marginTop: 6,
            background: "#f4e6ec",
            color: "#6b1636",
            border: "1px solid #d9b8c6",
            borderRadius: 10,
            padding: "8px 12px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Keluar
        </button>
      )}
    </section>
  );
}
