import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import products from "../data/products.json";

type Product = { id: string; name: string; price: number; img: string; tag: string };

export default function Home() {
  const prods = products as Product[];

  return (
    <div className="section">
      <div
        style={{
          padding: 28,
          borderRadius: 22,
          border: "1px solid rgba(255,255,255,.08)",
          background:
            "radial-gradient(1200px 500px at 10% 10%, rgba(214,177,94,.16), transparent 55%), radial-gradient(900px 400px at 95% 5%, rgba(102,179,255,.10), transparent 55%), rgba(255,255,255,.02)",
          boxShadow: "0 20px 60px rgba(0,0,0,.45)",
        }}
      >
        <div className="chip" style={{ width: "fit-content" }}>
          🔥 Reserva online · ✂️ Estilo barber premium · 🥃 Toalla caliente
        </div>

        <h1 className="heroTitle" style={{ marginTop: 14 }}>
          Aveng3ers Fade — tu mejor versión,{" "}
          <span style={{ color: "var(--gold)" }}>sin complicaciones</span>
        </h1>

        <p className="p" style={{ maxWidth: 820, marginTop: 10 }}>
          Cortes modernos, degradados precisos y barba cuidada con detalle. Experiencia rápida, ambiente elegante y
          resultados sólidos.
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
          <a href="/reservar">
            <Button>Reservar ahora</Button>
          </a>
          <a href="#catalogo">
            <Button variant="ghost">Ver catálogo</Button>
          </a>
          <a href="#horarios">
            <Button variant="ghost">Horarios</Button>
          </a>
        </div>

        <div className="grid grid-3" style={{ marginTop: 18 }}>
          <Card>
            <div className="cardTitle">Acabado limpio</div>
            <p className="cardMuted">Detalles, líneas y textura cuidada.</p>
          </Card>
          <Card>
            <div className="cardTitle">Barba con estilo</div>
            <p className="cardMuted">Perfila y define sin irritación.</p>
          </Card>
          <Card>
            <div className="cardTitle">Reserva inteligente</div>
            <p className="cardMuted">Slots de 30 min y barbero a elegir.</p>
          </Card>
        </div>
      </div>


      <div id="catalogo" style={{ marginTop: 28 }}>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>Nuestra tienda</h2>
          <p className="p" style={{ marginTop: 8 }}>
            Productos profesionales para barba y estilo. <b>Compra exclusiva en tienda</b>.
          </p>
        </div>

        <div className="shopGrid" style={{ marginTop: 18 }}>
          {prods.map((p) => (
            <div key={p.id} className="shopItem">
              <div className="shopImgWrap">
                <img className="shopImg" src={p.img} alt={p.name} />
              </div>

              <div className="shopName">{p.name.toUpperCase()}</div>
              <div className="shopPrice">{p.price},00 €</div>
              <div className="shopStars">★★★★★</div>
              <div className="shopTag">{p.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
      
  );
}