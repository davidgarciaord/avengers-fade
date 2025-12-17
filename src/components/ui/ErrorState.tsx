export default function ErrorState({ message = "Ha ocurrido un error." }: { message?: string }) {
  return (
    <div style={{ padding: 14, border: "1px solid rgba(255,255,255,.08)", borderRadius: 14, color: "#ffd0d0" }}>
      {message}
    </div>
  );
}
