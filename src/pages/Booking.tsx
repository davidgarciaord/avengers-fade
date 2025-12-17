import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import services from "../data/services.json";
import { createBooking, getBookings, type Booking } from "../api/bookings";
import { getBarbers, type Barber } from "../api/barbers";

type Service = { id: string; name: string; price: number; desc: string };

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function minutesNow() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function makeSlots() {
  const slots: string[] = [];
  const pushRange = (startH: number, endH: number) => {
    for (let h = startH; h < endH; h++) {
      slots.push(`${pad2(h)}:00`);
      slots.push(`${pad2(h)}:30`);
    }
  };

  pushRange(10, 14);
  pushRange(16, 20);

  return slots.filter((t) => t !== "14:00" && t !== "20:00");
}

export default function Booking() {
  const svc = services as Service[];
  const qc = useQueryClient();

  const { data: barbers = [], isLoading: barbersLoading, isError: barbersError } = useQuery({
    queryKey: ["barbers"],
    queryFn: getBarbers,
  });

  const { data: bookings = [], isLoading, isError } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });

  const [lastCreated, setLastCreated] = useState<Booking | null>(null);
  const [msg, setMsg] = useState<string>("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    barberId: 0,
    serviceId: svc[0]?.id ?? "cut",
    date: "",
    time: "",
  });

  const effectiveBarberId = form.barberId || (barbers[0]?.id ?? 0);

  const barberName = useMemo(() => {
    return (barbers as Barber[]).find((b) => b.id === effectiveBarberId)?.name ?? "—";
  }, [barbers, effectiveBarberId]);

  const total = useMemo(() => {
    return svc.find((s) => s.id === form.serviceId)?.price ?? 0;
  }, [form.serviceId, svc]);

  const allSlots = useMemo(() => makeSlots(), []);

  const availableSlots = useMemo(() => {
    const date = form.date;
    if (!date || !effectiveBarberId) return [];

    const occupied = new Set(
      bookings
        .filter((b) => b.date === date && b.barberId === effectiveBarberId)
        .map((b) => b.time)
    );

    const isToday = date === todayISO();
    const nowMin = minutesNow();

    return allSlots.filter((t) => {
      if (occupied.has(t)) return false;
      if (isToday && toMinutes(t) <= nowMin) return false;
      return true;
    });
  }, [form.date, effectiveBarberId, bookings, allSlots]);

  const createMut = useMutation({
    mutationFn: createBooking,
    onSuccess: (created) => {
      qc.invalidateQueries({ queryKey: ["bookings"] });
      setLastCreated(created);
    },
  });

  const submit = () => {
    if (createMut.isPending) return;

    setMsg("");
    setLastCreated(null);

    if (!form.name || !form.phone) {
      setMsg("Completa nombre y teléfono.");
      return;
    }

    const dateMin = todayISO();
    if (!form.date || form.date < dateMin) {
      setMsg("La fecha no puede ser anterior a hoy.");
      return;
    }

    if (!effectiveBarberId) {
      setMsg("Selecciona un barbero.");
      return;
    }

    if (!form.time) {
      setMsg("Selecciona una hora disponible.");
      return;
    }

    const isTaken = bookings.some(
      (b) => b.date === form.date && b.barberId === effectiveBarberId && b.time === form.time
    );
    if (isTaken) {
      setMsg("Esa hora ya está reservada para ese barbero. Elige otra.");
      return;
    }

    createMut.mutate({
      name: form.name,
      phone: form.phone,
      barberId: effectiveBarberId,
      serviceId: form.serviceId,
      date: form.date,
      time: form.time,
      createdAt: new Date().toISOString(),
    });

    setForm((prev) => ({ ...prev, name: "", phone: "", time: "" }));
  };

  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Reservar cita</h2>
      <p className="p" style={{ marginTop: 8 }}>
        Citas de 30 minutos.
      </p>

      <div style={{ marginTop: 14 }}>
        <Card>
          <div className="cardTitle">Nueva reserva</div>

          {(barbersLoading || isLoading) && <Loader />}
          {(barbersError || isError) && (
            <ErrorState message="No se pudo cargar la información (¿está corriendo npm run api?)." />
          )}

          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            <input
              className="inp"
              placeholder="Nombre"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="inp"
              placeholder="Teléfono"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <select
              className="inp"
              value={effectiveBarberId}
              onChange={(e) => setForm({ ...form, barberId: Number(e.target.value), time: "" })}
              disabled={barbers.length === 0}
            >
              {barbers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} — {b.role}
                </option>
              ))}
            </select>

            <div style={{ display: "grid", gap: 8 }}>
              <div className="cardMuted">Servicio:</div>

              <div style={{ display: "grid", gap: 8 }}>
                {svc.map((s) => {
                  const checked = form.serviceId === s.id;
                  return (
                    <label
                      key={s.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 10,
                        padding: 10,
                        border: "1px solid rgba(255,255,255,.08)",
                        borderRadius: 14,
                        background: checked ? "rgba(214,177,94,.10)" : "rgba(255,255,255,.02)",
                        cursor: "pointer",
                      }}
                    >
                      <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <input
                          type="radio"
                          name="service"
                          checked={checked}
                          onChange={() => setForm((prev) => ({ ...prev, serviceId: s.id }))}
                        />
                        <span>
                          <b>{s.name}</b>
                          <div style={{ color: "var(--muted)", fontSize: 12 }}>{s.desc}</div>
                        </span>
                      </span>
                      <b style={{ color: "var(--gold)" }}>{s.price}€</b>
                    </label>
                  );
                })}
              </div>
            </div>

            <input
              className="inp"
              type="date"
              min={todayISO()}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value, time: "" })}
            />

            <select
              className="inp"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              disabled={!form.date || availableSlots.length === 0}
            >
              <option value="">
                {!form.date
                  ? "Elige primero una fecha"
                  : availableSlots.length === 0
                  ? "No hay horas disponibles"
                  : "Selecciona una hora"}
              </option>
              {availableSlots.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="badge">
                Barbero: <b style={{ color: "var(--gold)" }}>{barberName}</b> · Total:{" "}
                <b style={{ color: "var(--gold)" }}>{total}€</b>
              </span>

              <Button onClick={submit} disabled={createMut.isPending}>
                {createMut.isPending ? "Guardando..." : "Confirmar"}
              </Button>
            </div>

            {msg && <ErrorState message={msg} />}
            {createMut.isError && <ErrorState message="No se pudo guardar la reserva." />}

            {lastCreated?.id && (
              <div
                style={{
                  marginTop: 10,
                  padding: 12,
                  borderRadius: 14,
                  border: "1px solid rgba(214,177,94,.35)",
                  background: "rgba(214,177,94,.10)",
                }}
              >
                <b>✅ Reserva creada</b>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>
                  Tu número de cita es:{" "}
                  <span style={{ color: "var(--gold)", fontWeight: 900 }}>#{lastCreated.id}</span>
                  {" · "}Guárdalo para dejar una reseña.
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
