export default function NotifView({ items = [] }) {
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
      <h2 style={{ margin: 0, color: "#4a1026", fontSize: 18 }}>Notif</h2>
      {items.length === 0 ? (
        <p style={{ margin: 0, fontSize: 13, color: "#686066" }}>
          Belum ada pemberitahuan baru.
        </p>
      ) : (
        items.map((n) => (
          <div
            key={n.id}
            style={{
              background: "#faf5f7",
              border: "1px solid #e8d8df",
              borderRadius: 12,
              padding: 10,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 13, color: "#4a1026" }}>
              {n.title}
            </div>
            <div style={{ fontSize: 12, color: "#5e565c", marginTop: 2 }}>
              {n.detail}
            </div>
          </div>
        ))
      )}
    </section>
  );
}
