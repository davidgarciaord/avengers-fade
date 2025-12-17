import Card from "../components/ui/Card";

export default function Gallery() {
  const galleryImages = [
    { src: "/gallery/Corte1.jpg", alt: "Corte degradado" },
    { src: "/gallery/Corte2.jpg", alt: "Fade clásico" },
    { src: "/gallery/Corte3.jpg", alt: "Arreglo de barba" },
    { src: "/gallery/Corte4.jpg", alt: "Corte degradado" },
    { src: "/gallery/Corte5.jpg", alt: "Fade clásico" },
    { src: "/gallery/Corte6.jpg", alt: "Arreglo de barba" },
    { src: "/gallery/Corte7.jpg", alt: "Corte degradado" },
    { src: "/gallery/Corte8.jpg", alt: "Fade clásico" },
    { src: "/gallery/Corte9.jpg", alt: "Arreglo de barba" },
    { src: "/gallery/Corte10.jpg", alt: "Corte degradado" },
    { src: "/gallery/Corte11.jpg", alt: "Fade clásico" },
    { src: "/gallery/Corte12.jpg", alt: "Arreglo de barba" },
  ];

  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Galería</h2>
      <p className="p" style={{ marginTop: 8 }}>Nuestros looks y acabados (selección propia).</p>

      <div className="grid grid-3" style={{ marginTop: 14 }}>
        {galleryImages.map((img, i) => (
          <Card key={`${img.src}-${i}`}>
            <div
              style={{
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,.08)",
                background: "rgba(255,255,255,.02)",
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  display: "block",
                  transition: "transform .4s ease",
                }}
                loading="lazy"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />
            </div>

            <p className="cardMuted" style={{ marginTop: 10 }}>{img.alt}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
