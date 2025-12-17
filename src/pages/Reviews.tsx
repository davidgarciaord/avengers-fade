import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import {
  bookingExists,
  createReview,
  getReviewByBookingId,
  getReviews,
  type Review,
} from "../api/reviews";

type FormState = {
  bookingId: string;
  rating: number;
  comment: string;
};

export default function Reviews() {
  const qc = useQueryClient();

  const { data: reviews = [], isLoading, isError } = useQuery({
    queryKey: ["reviews"],
    queryFn: getReviews,
  });

  const [form, setForm] = useState<FormState>({
    bookingId: "",
    rating: 5,
    comment: "",
  });

  const [msg, setMsg] = useState<string>("");

  const avg = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }, [reviews]);

  const createMut = useMutation({
    mutationFn: createReview,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      setForm({ bookingId: "", rating: 5, comment: "" });
    },
  });

  const submit = async () => {
  setMsg("");


  const bookingId = form.bookingId.trim().replace(/^#/, "");

  if (!bookingId) {
    setMsg("Introduce un ID de cita válido (ej: e494 o #e494).");
    return;
  }


  const exists = await bookingExists(bookingId);
  if (!exists) {
    setMsg("No existe una cita con ese ID. Revisa tu ID de reserva.");
    return;
  }


  const already = await getReviewByBookingId(bookingId);
  if (already.length > 0) {
    setMsg("Esa cita ya tiene una reseña. Solo se permite 1 reseña por cita.");
    return;
  }

 
  const payload: Omit<Review, "id"> = {
    bookingId,
    rating: form.rating,
    comment: form.comment.trim(),
    createdAt: new Date().toISOString(),
  };

  createMut.mutate(payload);
};


  return (
    <div className="section">
      <h2 style={{ margin: 0 }}>Reseñas</h2>
      <p className="p" style={{ marginTop: 8 }}>
        Para dejar una reseña necesitas el <b>número de tu cita</b> (solo 1 reseña por cita).
      </p>

      <div className="grid grid-2" style={{ marginTop: 14 }}>
        <Card>
          <div className="cardTitle">Deja tu reseña</div>

          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            <input
              className="inp"
              placeholder="Número de cita (ej: 1)"
              value={form.bookingId}
              onChange={(e) => setForm({ ...form, bookingId: e.target.value })}
            />

            <select
              className="inp"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} ⭐
                </option>
              ))}
            </select>

            <textarea
              className="inp"
              style={{ minHeight: 110, resize: "vertical" }}
              placeholder="¿Qué tal fue tu corte/barba?"
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="badge">
                Media: <b style={{ color: "var(--gold)" }}>{avg || "—"}</b> · {reviews.length} reseñas
              </span>

              <Button onClick={submit} disabled={createMut.isPending}>
                {createMut.isPending ? "Enviando..." : "Enviar"}
              </Button>
            </div>

            {msg && <ErrorState message={msg} />}
            {createMut.isError && <ErrorState message="No se pudo guardar la reseña." />}
          </div>
        </Card>

        <Card>
          <div className="cardTitle">Últimas reseñas</div>

          {isLoading && <Loader />}
          {isError && <ErrorState message="No se pudieron cargar las reseñas (¿está corriendo npm run api?)." />}

          {!isLoading && !isError && (
            <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
              {reviews.map((r) => (
                <div
                  key={r.id}
                  style={{
                    padding: 12,
                    border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 14,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <b>
                      {r.rating} ⭐ <span style={{ color: "var(--muted)", fontWeight: 500 }}>· cita #{r.bookingId}</span>
                    </b>
                    <span style={{ color: "var(--muted)", fontSize: 12 }}>
                      {new Date(r.createdAt).toLocaleDateString("es-ES")}
                    </span>
                  </div>
                  <div style={{ color: "var(--muted)", marginTop: 6 }}>{r.comment}</div>
                </div>
              ))}

              {reviews.length === 0 && <p className="p">Aún no hay reseñas.</p>}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
