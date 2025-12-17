import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import services from "../data/services.json";
import { getBookingById } from "../api/bookings";
import { getBarbers, type Barber } from "../api/barbers";

type Service = { id: string; name: string; price: number; desc: string };

export default function MyBooking() {
  const svc = services as Service[];
  const [bookingId, setBookingId] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);


  const { data: barbers = [] } = useQuery({
    queryKey: ["barbers"],
    queryFn: getBarbers,
  });

    const {
    data: booking,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["booking", submittedId],
    queryFn: () => {
      if (submittedId === null) throw new Error("No ID");
      return getBookingById(submittedId);
    },
    enabled: submittedId !== null,
    retry: false,
  });


  const barberName = useMemo(() => {
    if (!booking) return "—";
    return (barbers as Barber[]).find((b) => b.id === booking.barberId)?.name ?? `Barbero #${booking.barberId}`;
  }, [booking, barbers]);

  const serviceName = useMemo(() => {
    if (!booking) return "—";
    return svc.find((s) => s.id === booking.serviceId)?.name ?? booking.serviceId;
  }, [booking, svc]);

  const total = useMemo(() => {
    if (!booking) return 0;
    return svc.find((s) => s.id === booking.serviceId)?.price ?? 0;
  }, [booking, svc]);

  const submit = () => {

  const cleaned = bookingId.trim().replace(/^#/, "");
    if (!cleaned) return;

    setSubmittedId(cleaned);
    };


  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Consultar mi cita</h2>
      <p className="p" style={{ marginTop: 8 }}>
        Introduce tu <b>número de cita</b> para ver los detalles (privado).
      </p>

      <div className="grid grid-2" style={{ marginTop: 14 }}>
        <Card>
          <div className="cardTitle">Buscar por ID</div>

          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            <input
              className="inp"
              placeholder="Ej: 1"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
            />

            <Button onClick={submit} disabled={!bookingId.trim()}>
              Consultar
            </Button>

            <p className="cardMuted" style={{ margin: 0 }}>
              El ID te aparece al reservar: <b>#123</b>
            </p>
          </div>
        </Card>

        <Card>
          <div className="cardTitle">Resultado</div>

          {isLoading && <Loader />}

          {isError && (
            <ErrorState
              message={
                // típico: 404 si no existe
                "No existe una cita con ese ID o no se pudo cargar (¿está corriendo npm run api?)."
              }
            />
          )}

          {!isLoading && !isError && booking && (
            <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
              <div className="badge">
                Cita: <b style={{ color: "var(--gold)" }}>#{booking.id}</b>
              </div>

              <div style={{ color: "var(--muted)" }}>
                <b>Cliente:</b> {booking.name} · {booking.phone}
              </div>

              <div style={{ color: "var(--muted)" }}>
                <b>Fecha:</b> {booking.date} · <b>Hora:</b> {booking.time}
              </div>

              <div style={{ color: "var(--muted)" }}>
                <b>Barbero:</b> {barberName}
              </div>

              <div style={{ color: "var(--muted)" }}>
                <b>Servicio:</b> {serviceName} · <b>Total:</b>{" "}
                <span style={{ color: "var(--gold)", fontWeight: 900 }}>{total}€</span>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
                <a href="/resenas">
                  <Button variant="ghost">Dejar reseña</Button>
                </a>
                <a href="/reservar">
                  <Button variant="ghost">Reservar otra</Button>
                </a>
              </div>
            </div>
          )}

          {!isLoading && !isError && submittedId === null && (
            <p className="p" style={{ marginTop: 10 }}>
              Aún no has buscado ninguna cita.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
