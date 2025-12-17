import { useQuery } from "@tanstack/react-query";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import { getBarbers } from "../api/barbers";

export default function Team() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["barbers"],
    queryFn: getBarbers,
  });

  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Barberos</h2>
      <p className="p" style={{ marginTop: 8 }}>Equipo real (datos desde nuestra BD db.json).</p>

      {isLoading && <Loader />}
      {isError && <ErrorState message="No se pudieron cargar los barberos (¿está corriendo npm run api?)." />}

      {data && (
        <div className="grid grid-3" style={{ marginTop: 14 }}>
          {data.map((b) => (
            <Card key={b.id}>
              <img
                src={b.image}
                alt={b.name}
                style={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,.08)",
                }}
              />
              <div className="cardTitle" style={{ marginTop: 10 }}>
                {b.name}
              </div>
              <p className="cardMuted">{b.role}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
