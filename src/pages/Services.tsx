import Card from "../components/ui/Card";
import services from "../data/services.json";
import Button from "../components/ui/Button";
import { useLocalStorage } from "../hooks/useLocalStorage";

type Service = { id: string; name: string; price: number; desc: string };

export default function Services() {
  const [fav, setFav] = useLocalStorage<string[]>("fav_services", []);

  const toggle = (id: string) =>
    setFav(fav.includes(id) ? fav.filter((x) => x !== id) : [...fav, id]);

  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Servicios</h2>
      <p className="p" style={{ marginTop: 8 }}>Precios claros y resultados consistentes.</p>

      <div className="grid grid-3" style={{ marginTop: 14 }}>
        {(services as Service[]).map((s) => (
          <Card key={s.id}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <div className="cardTitle">{s.name}</div>
              <div style={{ color: "var(--gold)", fontWeight: 900 }}>{s.price}€</div>
            </div>
            <p className="cardMuted">{s.desc}</p>
            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              <Button variant="ghost" onClick={() => toggle(s.id)}>
                {fav.includes(s.id) ? "★ Favorito" : "☆ Añadir a favoritos"}
              </Button>
              <a href="/reservar"><Button>Reservar</Button></a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
